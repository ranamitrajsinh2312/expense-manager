import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

// GET all projects
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    const where = userId ? { userId: parseInt(userId) } : {};

    const projects = await prisma.project.findMany({
      where,
      include: {
        user: true,
      },
    });
    return NextResponse.json(projects);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch projects' },
      { status: 500 }
    );
  }
}

// POST create new project
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      projectName,
      projectLogo,
      projectStartDate,
      projectEndDate,
      projectDetail,
      description,
      isActive,
      userId,
    } = body;

    const project = await prisma.project.create({
      data: {
        projectName,
        projectLogo,
        projectStartDate,
        projectEndDate,
        projectDetail,
        description,
        isActive,
        userId,
      },
    });
    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create project' },
      { status: 500 }
    );
  }
}
