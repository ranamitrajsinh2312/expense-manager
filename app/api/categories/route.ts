import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

// GET all categories
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    const where = userId ? { userId: parseInt(userId) } : {};

    const categories = await prisma.category.findMany({
      where,
      include: {
        user: true,
        subCategories: {
          where: { isActive: true },
        },
      },
      orderBy: { sequence: 'asc' },
    });
    return NextResponse.json(categories);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch categories' },
      { status: 500 }
    );
  }
}

// POST create new category
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      categoryName,
      logoPath,
      isExpense,
      isIncome,
      description,
      userId,
      sequence,
    } = body;

    const category = await prisma.category.create({
      data: {
        categoryName,
        logoPath,
        isExpense,
        isIncome,
        description,
        userId,
        sequence,
      },
    });
    return NextResponse.json(category, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create category' },
      { status: 500 }
    );
  }
}
