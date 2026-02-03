import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

type RouteParams = { params: Promise<{ id: string }> };

// GET income by id
export async function GET(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const { id } = await params;
    const incomeId = parseInt(id);
    const income = await prisma.income.findUnique({
      where: { incomeId },
      include: {
        people: true,
        category: true,
        subCategory: true,
        project: true,
        user: true,
      },
    });

    if (!income) {
      return NextResponse.json({ error: 'Income not found' }, { status: 404 });
    }

    return NextResponse.json(income);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch income' },
      { status: 500 }
    );
  }
}

// PUT update income
export async function PUT(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const { id } = await params;
    const incomeId = parseInt(id);
    const body = await request.json();

    const income = await prisma.income.update({
      where: { incomeId },
      data: body,
    });
    return NextResponse.json(income);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update income' },
      { status: 500 }
    );
  }
}

// DELETE income
export async function DELETE(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const { id } = await params;
    const incomeId = parseInt(id);
    await prisma.income.delete({
      where: { incomeId },
    });
    return NextResponse.json({ message: 'Income deleted successfully' });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete income' },
      { status: 500 }
    );
  }
}
