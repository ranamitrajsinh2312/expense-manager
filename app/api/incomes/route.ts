import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

// GET all incomes
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    const where = userId ? { userId: parseInt(userId) } : {};

    const incomes = await prisma.income.findMany({
      where,
      include: {
        people: true,
        category: true,
        subCategory: true,
        project: true,
        user: true,
      },
      orderBy: { incomeDate: 'desc' },
    });
    return NextResponse.json(incomes);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch incomes' },
      { status: 500 }
    );
  }
}

// POST create new income
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      incomeDate,
      amount,
      incomeDetail,
      attachmentPath,
      description,
      peopleId,
      categoryId,
      subCategoryId,
      projectId,
      userId,
    } = body;

    const income = await prisma.income.create({
      data: {
        incomeDate,
        amount,
        incomeDetail,
        attachmentPath,
        description,
        peopleId,
        categoryId,
        subCategoryId,
        projectId,
        userId,
      },
    });
    return NextResponse.json(income, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create income' },
      { status: 500 }
    );
  }
}
