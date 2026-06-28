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

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { name, address, latitude, longitude, totalSlots, availableSlots, price } = body;

    const parking = await prisma.parking.update({
      where: { id: params.id },
      data: {
        name,
        address,
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude),
        totalSlots: parseInt(totalSlots),
        availableSlots: parseInt(availableSlots),
        price: parseFloat(price),
      },
    });

    return NextResponse.json(parking);
  } catch (error) {
    console.error('Error updating parking:', error);
    return NextResponse.json({ error: 'Failed to update parking' }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.parking.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ message: 'Parking deleted successfully' });
  } catch (error) {
    console.error('Error deleting parking:', error);
    return NextResponse.json({ error: 'Failed to delete parking' }, { status: 500 });
  }
}
