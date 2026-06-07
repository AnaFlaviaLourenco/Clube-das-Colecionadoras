import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { withAuth } from '@/lib/apiHelper';

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  return withAuth(req, async (userId) => {
    const figurinhaId = parseInt(params.id);

    // Check user has seals
    const selos = await prisma.userSelos.findUnique({ where: { userId } });
    if (!selos || selos.quantidade < 1) {
      return NextResponse.json({ error: 'Você não tem selos suficientes' }, { status: 400 });
    }

    // Check sticker exists
    const figurinha = await prisma.figurinha.findUnique({ where: { id: figurinhaId } });
    if (!figurinha) {
      return NextResponse.json({ error: 'Figurinha não encontrada' }, { status: 404 });
    }

    // Check not already owned
    const existing = await prisma.userFigurinha.findUnique({
      where: { userId_figurinhaId: { userId, figurinhaId } },
    });
    if (existing) {
      return NextResponse.json({ error: 'Você já tem esta figurinha' }, { status: 409 });
    }

    // Deduct 1 seal and add sticker in transaction
    await prisma.$transaction([
      prisma.userSelos.update({
        where: { userId },
        data: { quantidade: { decrement: 1 } },
      }),
      prisma.userFigurinha.create({
        data: { userId, figurinhaId },
      }),
    ]);

    return NextResponse.json({ success: true, figurinha });
  });
}
