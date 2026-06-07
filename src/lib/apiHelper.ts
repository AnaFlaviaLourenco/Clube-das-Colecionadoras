import { NextRequest, NextResponse } from 'next/server';
import { verifyToken, getTokenFromRequest } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { seedDatabase } from '@/lib/seed';

let seeded = false;

export async function withAuth(
  req: NextRequest,
  handler: (userId: number) => Promise<NextResponse>
): Promise<NextResponse> {
  // Auto-seed on first request
  if (!seeded) {
    await seedDatabase();
    seeded = true;
  }

  const token = getTokenFromRequest(req);
  if (!token) {
    return NextResponse.json({ error: 'Não autenticado' }, { status: 401 });
  }

  const payload = await verifyToken(token);
  if (!payload) {
    return NextResponse.json({ error: 'Token inválido' }, { status: 401 });
  }

  return handler(payload.userId);
}

export async function withSeed(): Promise<void> {
  if (!seeded) {
    await seedDatabase();
    seeded = true;
  }
}
