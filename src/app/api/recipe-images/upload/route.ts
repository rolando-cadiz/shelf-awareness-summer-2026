import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import authOptions from '@/lib/authOptions';
import { prisma } from '@/lib/prisma';

const MAX_IMAGE_DATA_URL_LENGTH = 7_000_000;

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  const userEmail = session?.user?.email;

  if (!userEmail) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  try {
    const { recipeId: rawRecipeId, url, name } = await request.json();
    const recipeId = Number(rawRecipeId);

    if (!Number.isInteger(recipeId) || recipeId < 1 || typeof name !== 'string' || !name.trim()) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    if (
      typeof url !== 'string' ||
      !/^data:image\/(png|jpeg|gif|webp);base64,/.test(url) ||
      url.length > MAX_IMAGE_DATA_URL_LENGTH
    ) {
      return NextResponse.json({ error: 'Invalid image data' }, { status: 400 });
    }

    const recipe = await prisma.recipe.findUnique({ where: { id: recipeId }, select: { id: true } });
    if (!recipe) {
      return NextResponse.json({ error: 'Recipe not found' }, { status: 404 });
    }

    const image = await prisma.recipeImage.create({
      data: {
        recipeId,
        userEmail,
        url,
        name: name.trim(),
      },
    });

    return NextResponse.json(image, { status: 201 });
  } catch (error) {
    console.error('Failed to upload recipe image:', error);
    return NextResponse.json({ error: 'Failed to upload image' }, { status: 500 });
  }
}
