import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

// GET all users
export async function GET(request: NextRequest) {
  try {
    const users = await prisma.user.findMany({
      select: {
        userId: true,
        userName: true,
        emailAddress: true,
        mobileNo: true,
        profileImage: true,
        created: true,
        modified: true,
      },
    });
    return NextResponse.json(users);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    );
  }
}

// POST create new user (sign up)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userName, emailAddress, password, mobileNo, profileImage } = body;

    const user = await prisma.user.create({
      data: {
        userName,
        emailAddress,
        password,
        mobileNo,
        profileImage,
      },
      select: {
        userId: true,
        userName: true,
        emailAddress: true,
        mobileNo: true,
        profileImage: true,
        created: true,
        modified: true,
      },
    });
    return NextResponse.json(user, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create user' },
      { status: 500 }
    );
  }
}
