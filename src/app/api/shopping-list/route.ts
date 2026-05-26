import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import authOptions from '@/lib/authOptions';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const session = await getServerSession(authOptions);
  const owner = session?.user?.email;

  if (!owner) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  const shoppingLists = await prisma.shoppingList.findMany({
    where: { owner },
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json({ shoppingLists });
}
