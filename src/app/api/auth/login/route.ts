import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/db';
import { signToken } from '@/lib/auth';
import { withSeed } from '@/lib/apiHelper';

export async function POST(req: NextRequest) {
  await withSeed();
  try {
    const { email, senha } = await req.json();

    if (!email || !senha) {
      return NextResponse.json({ error: 'Preencha email e senha' }, { status: 400 });
    }

    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        selos: true,
        _count: { select: { figurinhas: true, missoes: true } },
      },
    });

    if (!user) {
      return NextResponse.json({ error: 'Email ou senha incorretos' }, { status: 401 });
    }

    const ok = await bcrypt.compare(senha, user.senhaHash);
    if (!ok) {
      return NextResponse.json({ error: 'Email ou senha incorretos' }, { status: 401 });
    }

    const token = await signToken({ userId: user.id, email: user.email });

    return NextResponse.json({
      token,
      user: {
        id: user.id,
        nome: user.nome,
        email: user.email,
        selos: user.selos?.quantidade ?? 0,
        figurinhasCount: user._count.figurinhas,
        missoesCount: user._count.missoes,
      },
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 });
  }
}
