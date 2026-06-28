import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const parkings = await prisma.parking.findMany({
      select: {
        id: true,
        name: true,
        address: true,
        latitude: true,
        longitude: true,
        totalSlots: true,
        availableSlots: true,
        price: true,
      },
    });

    return NextResponse.json(parkings);
  } catch (error) {
    console.error('Error fetching parkings:', error);
    return NextResponse.json({ error: 'Failed to fetch parkings' }, { status: 500 });
  }
}
