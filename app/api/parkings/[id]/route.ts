import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const parking = await prisma.parking.findUnique({
      where: { id: params.id },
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

    if (!parking) {
      return NextResponse.json({ error: 'Parking not found' }, { status: 404 });
    }

    return NextResponse.json(parking);
  } catch (error) {
    console.error('Error fetching parking:', error);
    return NextResponse.json({ error: 'Failed to fetch parking' }, { status: 500 });
  }
}
