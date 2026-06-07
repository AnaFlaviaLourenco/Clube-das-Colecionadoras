import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { withAuth } from '@/lib/apiHelper';

export async function GET(req: NextRequest) {
  return withAuth(req, async (userId) => {
    const [figurinhas, userFigurinhas] = await Promise.all([
      prisma.figurinha.findMany({ orderBy: { numero: 'asc' } }),
      prisma.userFigurinha.findMany({
        where: { userId },
        select: { figurinhaId: true, coladaEm: true },
      }),
    ]);

    const owned = new Set(userFigurinhas.map((uf) => uf.figurinhaId));

    const album = figurinhas.map((f) => ({
      ...f,
      filled: owned.has(f.id),
    }));

    return NextResponse.json({ album });
  });
}
