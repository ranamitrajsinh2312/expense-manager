import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { hashPassword } from '@/app/lib/auth';

type RouteParams = { params: Promise<{ id: string }> };

// GET user by id
export async function GET(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const { id } = await params;
    const userId = parseInt(id);
    const user = await prisma.user.findUnique({
      where: { userId },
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

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json(user);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch user' },
      { status: 500 }
    );
  }
}

// PUT update user
export async function PUT(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const { id } = await params;
    const userId = parseInt(id);
    const body = await request.json();

    // If password is being updated, hash it
    if (body.password) {
      body.password = await hashPassword(body.password);
    }

    const user = await prisma.user.update({
      where: { userId },
      data: body,
      select: {
        userId: true,
        userName: true,
        emailAddress: true,
        mobileNo: true,
        profileImage: true,
      },
    });
    return NextResponse.json(user);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update user' },
      { status: 500 }
    );
  }
}

// DELETE user
export async function DELETE(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const { id } = await params;
    const userId = parseInt(id);
    await prisma.user.delete({
      where: { userId },
    });
    return NextResponse.json({ message: 'User deleted successfully' });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete user' },
      { status: 500 }
    );
  }
}
