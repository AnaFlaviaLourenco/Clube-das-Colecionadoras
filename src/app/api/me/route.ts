import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { withAuth } from '@/lib/apiHelper';

export async function GET(req: NextRequest) {
  return withAuth(req, async (userId) => {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        selos: true,
        _count: { select: { figurinhas: true, missoes: true } },
      },
    });

    if (!user) {
      return NextResponse.json({ error: 'Usuário não encontrado' }, { status: 404 });
    }

    return NextResponse.json({
      user: {
        id: user.id,
        nome: user.nome,
        email: user.email,
        selos: user.selos?.quantidade ?? 0,
        figurinhasCount: user._count.figurinhas,
        missoesCount: user._count.missoes,
      },
    });
  });
}
