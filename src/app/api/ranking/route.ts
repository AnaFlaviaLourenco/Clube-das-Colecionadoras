import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { withAuth } from '@/lib/apiHelper';

export async function GET(req: NextRequest) {
  return withAuth(req, async (_userId) => {
    const users = await prisma.user.findMany({
      include: {
        _count: { select: { figurinhas: true } },
        selos: true,
      },
      orderBy: {
        figurinhas: { _count: 'desc' },
      },
      take: 20,
    });

    const ranking = users.map((u, i) => ({
      pos: i + 1,
      nome: u.nome,
      figurinhas: u._count.figurinhas,
      selos: u.selos?.quantidade ?? 0,
    }));

    return NextResponse.json({ ranking });
  });
}
