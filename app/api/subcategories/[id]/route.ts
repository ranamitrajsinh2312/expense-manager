import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

type RouteParams = { params: Promise<{ id: string }> };

// GET subcategory by id
export async function GET(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const { id } = await params;
    const subCategoryId = parseInt(id);
    const subCategory = await prisma.subCategory.findUnique({
      where: { subCategoryId },
      include: {
        category: true,
      },
    });

    if (!subCategory) {
      return NextResponse.json(
        { error: 'Subcategory not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(subCategory);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch subcategory' },
      { status: 500 }
    );
  }
}

// PUT update subcategory
export async function PUT(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const { id } = await params;
    const subCategoryId = parseInt(id);
    const body = await request.json();

    const subCategory = await prisma.subCategory.update({
      where: { subCategoryId },
      data: body,
    });
    return NextResponse.json(subCategory);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update subcategory' },
      { status: 500 }
    );
  }
}

// DELETE subcategory
export async function DELETE(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const { id } = await params;
    const subCategoryId = parseInt(id);
    await prisma.subCategory.delete({
      where: { subCategoryId },
    });
    return NextResponse.json({
      message: 'Subcategory deleted successfully',
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete subcategory' },
      { status: 500 }
    );
  }
}
