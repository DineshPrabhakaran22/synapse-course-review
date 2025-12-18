import { NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';
import { UniversitySchema } from '@/lib/zodSchemas';

export async function GET() {
  try {
    const universities = await prisma.university.findMany({
      orderBy: { name: 'asc' },
    });
    return NextResponse.json(universities);
  } catch (error) {
    console.error('Error fetching universities:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validatedFields = UniversitySchema.safeParse(body);

    if (!validatedFields.success) {
      return NextResponse.json(
        { error: 'Invalid fields', details: validatedFields.error.flatten() },
        { status: 400 }
      );
    }

    const { name, websiteUrl } = validatedFields.data;

    const existingUniversity = await prisma.university.findUnique({
      where: { websiteUrl },
    });

    if (existingUniversity) {
      return NextResponse.json(
        { error: 'University with this website already exists' },
        { status: 409 }
      );
    }

    const university = await prisma.university.create({
      data: {
        name,
        websiteUrl,
      },
    });

    return NextResponse.json(university, { status: 201 });
  } catch (error) {
    console.error('Error creating university:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
