import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

// GET all subcategories
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const categoryId = searchParams.get('categoryId');
    const userId = searchParams.get('userId');

    // Build where clause
    const where: { categoryId?: number; category?: { userId: number } } = {};
    if (categoryId) {
      where.categoryId = parseInt(categoryId);
    }
    if (userId) {
      where.category = { userId: parseInt(userId) };
    }

    const subcategories = await prisma.subCategory.findMany({
      where,
      include: {
        category: true,
      },
    });
    return NextResponse.json(subcategories);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch subcategories' },
      { status: 500 }
    );
  }
}

// POST create new subcategory
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      subCategoryName,
      logoPath,
      isExpense,
      isIncome,
      isActive,
      description,
      sequence,
      categoryId,
    } = body;

    const subcategory = await prisma.subCategory.create({
      data: {
        subCategoryName,
        logoPath,
        isExpense,
        isIncome,
        isActive,
        description,
        sequence,
        categoryId,
      },
    });
    return NextResponse.json(subcategory, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create subcategory' },
      { status: 500 }
    );
  }
}
