import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { withAuth } from '@/lib/apiHelper';

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  return withAuth(req, async (userId) => {
    const missaoId = parseInt(params.id);

    const missao = await prisma.missao.findUnique({ where: { id: missaoId, ativa: true } });
    if (!missao) {
      return NextResponse.json({ error: 'Missão não encontrada' }, { status: 404 });
    }

    const existing = await prisma.userMissao.findUnique({
      where: { userId_missaoId: { userId, missaoId } },
    });
    if (existing) {
      return NextResponse.json({ error: 'Missão já completada' }, { status: 409 });
    }

    // Award seals and mark mission complete in transaction
    await prisma.$transaction([
      prisma.userMissao.create({ data: { userId, missaoId } }),
      prisma.userSelos.upsert({
        where: { userId },
        update: { quantidade: { increment: missao.selosRecompensa } },
        create: { userId, quantidade: missao.selosRecompensa },
      }),
    ]);

    return NextResponse.json({ success: true, selosGanhos: missao.selosRecompensa });
  });
}
