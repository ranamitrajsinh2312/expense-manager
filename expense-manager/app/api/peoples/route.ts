import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

// GET all peoples
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    const where = userId ? { userId: parseInt(userId) } : {};

    const peoples = await prisma.people.findMany({
      where,
      include: {
        user: true,
      },
    });
    return NextResponse.json(peoples);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch peoples' },
      { status: 500 }
    );
  }
}

// POST create new person
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      peopleCode,
      password,
      peopleName,
      email,
      mobileNo,
      description,
      isActive,
      userId,
    } = body;

    const people = await prisma.people.create({
      data: {
        peopleCode,
        password,
        peopleName,
        email,
        mobileNo,
        description,
        isActive,
        userId,
      },
    });
    return NextResponse.json(people, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create people' },
      { status: 500 }
    );
  }
}
