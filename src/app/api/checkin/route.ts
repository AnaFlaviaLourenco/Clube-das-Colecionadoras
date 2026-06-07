import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { withAuth } from '@/lib/apiHelper';

const CHECKIN_SCHEDULE = [1, 1, 1, 1, 2, 2, 3]; // selos por dia (dia 1-7)

function getToday(): string {
  return new Date().toISOString().split('T')[0];
}

export async function POST(req: NextRequest) {
  return withAuth(req, async (userId) => {
    const today = getToday();

    const existing = await prisma.checkin.findUnique({
      where: { userId_data: { userId, data: today } },
    });

    if (existing) {
      return NextResponse.json({ error: 'Check-in já feito hoje' }, { status: 409 });
    }

    // Count consecutive days (for streak bonus)
    const recentCheckins = await prisma.checkin.findMany({
      where: { userId },
      orderBy: { data: 'desc' },
      take: 7,
    });

    const streak = recentCheckins.length;
    const dayIndex = Math.min(streak, CHECKIN_SCHEDULE.length - 1);
    const selosGanhos = CHECKIN_SCHEDULE[dayIndex];

    await prisma.$transaction([
      prisma.checkin.create({ data: { userId, data: today, selosGanhos } }),
      prisma.userSelos.upsert({
        where: { userId },
        update: { quantidade: { increment: selosGanhos } },
        create: { userId, quantidade: selosGanhos },
      }),
    ]);

    return NextResponse.json({ success: true, selosGanhos });
  });
}

export async function GET(req: NextRequest) {
  return withAuth(req, async (userId) => {
    const today = getToday();

    // Get last 7 days
    const sevenDays = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      return d.toISOString().split('T')[0];
    });

    const checkins = await prisma.checkin.findMany({
      where: { userId, data: { in: sevenDays } },
      select: { data: true, selosGanhos: true },
    });

    const checkinMap = new Map(checkins.map((c) => [c.data, c.selosGanhos]));
    const todayDone = checkinMap.has(today);

    const days = sevenDays.map((date, i) => {
      const dayNum = i + 1;
      const isDone = checkinMap.has(date);
      const isToday = date === today;
      const scheduleIndex = Math.min(i, CHECKIN_SCHEDULE.length - 1);

      return {
        dia: dayNum,
        date,
        label: isToday ? 'Hoje' : `Dia ${dayNum}`,
        status: isDone ? 'done' : isToday ? 'today' : 'pending',
        selos: CHECKIN_SCHEDULE[scheduleIndex],
      };
    });

    return NextResponse.json({ days, todayDone });
  });
}
