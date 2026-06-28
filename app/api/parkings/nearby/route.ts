import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const lat = searchParams.get('lat');
    const lng = searchParams.get('lng');
    const radius = searchParams.get('radius');

    if (!lat || !lng || !radius) {
      return NextResponse.json(
        { error: 'Missing required parameters: lat, lng, radius' },
        { status: 400 }
      );
    }

    const latNum = parseFloat(lat);
    const lngNum = parseFloat(lng);
    const radiusNum = parseInt(radius);

    if (isNaN(latNum) || isNaN(lngNum) || isNaN(radiusNum)) {
      return NextResponse.json(
        { error: 'Invalid parameters' },
        { status: 400 }
      );
    }

    // Use PostGIS spatial query
    const result = await prisma.$queryRaw`
      SELECT
        id,
        name,
        address,
        latitude,
        longitude,
        total_slots as "totalSlots",
        available_slots as "availableSlots",
        price,
        ST_Distance(
          location::geography,
          ST_SetSRID(ST_MakePoint(${lngNum}, ${latNum}), 4326)::geography
        ) AS distance
      FROM parkings
      WHERE ST_DWithin(
        location::geography,
        ST_SetSRID(ST_MakePoint(${lngNum}, ${latNum}), 4326)::geography,
        ${radiusNum}
      )
      ORDER BY distance;
    `;

    return NextResponse.json(result);
  } catch (error) {
    console.error('Error fetching nearby parkings:', error);
    return NextResponse.json(
      { error: 'Failed to fetch nearby parkings' },
      { status: 500 }
    );
  }
}
