import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ recipeId: string }> },
) {
  const { recipeId: rawRecipeId } = await params;
  const recipeId = Number(rawRecipeId);

  if (!Number.isInteger(recipeId) || recipeId < 1) {
    return NextResponse.json({ error: 'Invalid recipeId' }, { status: 400 });
  }

  try {
    const images = await prisma.recipeImage.findMany({
      where: { recipeId },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(images);
  } catch (error) {
    console.error('Failed to fetch recipe images:', error);
    return NextResponse.json({ error: 'Failed to fetch images' }, { status: 500 });
  }
}
