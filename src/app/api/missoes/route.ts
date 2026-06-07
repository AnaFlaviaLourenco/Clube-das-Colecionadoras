import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { withAuth } from '@/lib/apiHelper';

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const categoria = url.searchParams.get('categoria') || undefined;

  return withAuth(req, async (userId) => {
    const [missoes, userMissoes] = await Promise.all([
      prisma.missao.findMany({
        where: {
          ativa: true,
          ...(categoria && categoria !== 'Destaques' ? { categoria } : {}),
        },
        orderBy: { id: 'asc' },
      }),
      prisma.userMissao.findMany({
        where: { userId },
        select: { missaoId: true },
      }),
    ]);

    const completedSet = new Set(userMissoes.map((um) => um.missaoId));

    const result = missoes.map((m) => ({
      ...m,
      completed: completedSet.has(m.id),
    }));

    return NextResponse.json({ missoes: result });
  });
}
