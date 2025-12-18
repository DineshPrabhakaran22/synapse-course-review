import { NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';
import { UniversitySchema } from '@/lib/zodSchemas';

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();
    const validatedFields = UniversitySchema.safeParse(body);

    if (!validatedFields.success) {
      return NextResponse.json(
        { error: 'Invalid fields', details: validatedFields.error.flatten() },
        { status: 400 }
      );
    }

    const { name, websiteUrl } = validatedFields.data;

    // Check if university exists
    const existingUniversity = await prisma.university.findUnique({
      where: { id },
    });

    if (!existingUniversity) {
      return NextResponse.json(
        { error: 'University not found' },
        { status: 404 }
      );
    }

    // Check if websiteUrl is taken by another university
    const duplicateUniversity = await prisma.university.findUnique({
      where: { websiteUrl },
    });

    if (duplicateUniversity && duplicateUniversity.id !== id) {
      return NextResponse.json(
        { error: 'University with this website already exists' },
        { status: 409 }
      );
    }

    const updatedUniversity = await prisma.university.update({
      where: { id },
      data: {
        name,
        websiteUrl,
      },
    });

    return NextResponse.json(updatedUniversity);
  } catch (error) {
    console.error('Error updating university:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const existingUniversity = await prisma.university.findUnique({
      where: { id },
    });

    if (!existingUniversity) {
      return NextResponse.json(
        { error: 'University not found' },
        { status: 404 }
      );
    }

    await prisma.university.delete({
      where: { id },
    });

    return NextResponse.json({ message: 'University deleted successfully' });
  } catch (error) {
    console.error('Error deleting university:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
