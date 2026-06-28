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
        createdAt: true,
        updatedAt: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(parkings);
  } catch (error) {
    console.log('Error fetching parkings:', error);
    return NextResponse.json({ error: 'Failed to fetch parkings' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, address, latitude, longitude, totalSlots, availableSlots, price } = body;

    if (!name || !address || !latitude || !longitude || !totalSlots || !availableSlots || !price) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const parking = await prisma.parking.create({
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

    return NextResponse.json(parking, { status: 201 });
  } catch (error) {
    console.error('Error creating parking:', error);
    return NextResponse.json({ error: 'Failed to create parking' }, { status: 500 });
  }
}
