import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

// GET person by id
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const peopleId = parseInt(params.id);
    const person = await prisma.people.findUnique({
      where: { peopleId },
      include: {
        user: true,
      },
    });

    if (!person) {
      return NextResponse.json({ error: 'Person not found' }, { status: 404 });
    }

    return NextResponse.json(person);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch person' },
      { status: 500 }
    );
  }
}

// PUT update person
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const peopleId = parseInt(params.id);
    const body = await request.json();

    const person = await prisma.people.update({
      where: { peopleId },
      data: body,
    });
    return NextResponse.json(person);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update person' },
      { status: 500 }
    );
  }
}

// DELETE person
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const peopleId = parseInt(params.id);
    await prisma.people.delete({
      where: { peopleId },
    });
    return NextResponse.json({ message: 'Person deleted successfully' });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete person' },
      { status: 500 }
    );
  }
}
