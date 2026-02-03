import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

// GET all expenses
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    const where = userId ? { userId: parseInt(userId) } : {};

    const expenses = await prisma.expense.findMany({
      where,
      include: {
        people: true,
        category: true,
        subCategory: true,
        project: true,
        user: true,
      },
      orderBy: { expenseDate: 'desc' },
    });
    return NextResponse.json(expenses);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch expenses' },
      { status: 500 }
    );
  }
}

// POST create new expense
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      expenseDate,
      amount,
      expenseDetail,
      attachmentPath,
      description,
      peopleId,
      categoryId,
      subCategoryId,
      projectId,
      userId,
    } = body;

    // Validate required fields
    if (!expenseDate || !amount || !peopleId || !userId) {
      return NextResponse.json(
        { error: 'Missing required fields: expenseDate, amount, peopleId, userId' },
        { status: 400 }
      );
    }

    const expense = await prisma.expense.create({
      data: {
        expenseDate: new Date(expenseDate),
        amount: parseFloat(amount.toString()),
        expenseDetail: expenseDetail || null,
        attachmentPath: attachmentPath || null,
        description: description || null,
        peopleId: parseInt(peopleId.toString()),
        categoryId: categoryId ? parseInt(categoryId.toString()) : null,
        subCategoryId: subCategoryId ? parseInt(subCategoryId.toString()) : null,
        projectId: projectId ? parseInt(projectId.toString()) : null,
        userId: parseInt(userId.toString()),
      },
      include: {
        people: true,
        category: true,
        user: true,
      },
    });
    return NextResponse.json(expense, { status: 201 });
  } catch (error) {
    console.error('Error creating expense:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to create expense' },
      { status: 500 }
    );
  }
}
