import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Check if default user exists
    let user = await prisma.user.findFirst({
      where: { emailAddress: 'default@expensemanager.com' },
    });

    // If not, create it
    if (!user) {
      user = await prisma.user.create({
        data: {
          userName: 'Default User',
          emailAddress: 'default@expensemanager.com',
          password: 'hashed_password', // In production, hash this
          mobileNo: '0000000000',
          created: new Date(),
          modified: new Date(),
        },
      });
    }

    // Check if default person exists
    let person = await prisma.people.findFirst({
      where: { email: 'default@person.com' },
    });

    // If not, create it
    if (!person) {
      person = await prisma.people.create({
        data: {
          peopleName: 'Self',
          email: 'default@person.com',
          password: 'hashed_password',
          mobileNo: '0000000000',
          userId: user.userId,
        },
      });
    }

    return NextResponse.json({
      message: 'Seed completed',
      userId: user.userId,
      peopleId: person.peopleId,
      user,
      person,
    });
  } catch (error) {
    console.error('Seed error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Seed failed' },
      { status: 500 }
    );
  }
}
