'use server';

import { prisma } from '@/app/lib/prisma';

export async function getUniversities() {
  try {
    const universities = await prisma.university.findMany({
      select: {
        id: true,
        name: true,
      },
      orderBy: {
        name: 'asc',
      },
    });
    return universities;
  } catch (error) {
    console.error('Failed to fetch universities:', error);
    return [];
  }
}
