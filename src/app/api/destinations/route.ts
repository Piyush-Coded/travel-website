import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q') || '';
    const category = searchParams.get('category') || '';
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');
    const featured = searchParams.get('featured');
    const limit = parseInt(searchParams.get('limit') || '12');
    const offset = parseInt(searchParams.get('offset') || '0');

    const where: any = {};

    if (query) {
      where.OR = [
        { name: { contains: query } },
        { country: { contains: query } },
        { description: { contains: query } },
      ];
    }

    if (category) {
      where.category = { slug: category };
    }

    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = parseFloat(minPrice);
      if (maxPrice) where.price.lte = parseFloat(maxPrice);
    }

    if (featured === 'true') {
      where.featured = true;
    }

    const [destinations, total] = await Promise.all([
      prisma.destination.findMany({
        where,
        include: {
          category: true,
          _count: {
            select: { reviews: true },
          },
        },
        orderBy: { createdAt: 'desc' },
        take: limit,
        skip: offset,
      }),
      prisma.destination.count({ where }),
    ]);

    return NextResponse.json({
      destinations,
      total,
      hasMore: offset + limit < total,
    });
  } catch (error) {
    console.error('Destinations fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch destinations' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();

    const destination = await prisma.destination.create({
      data: {
        name: data.name,
        slug: data.slug || data.name.toLowerCase().replace(/\s+/g, '-'),
        country: data.country,
        description: data.description,
        longDesc: data.longDesc,
        image: data.image,
        gallery: data.gallery,
        price: data.price,
        featured: data.featured || false,
        latitude: data.latitude,
        longitude: data.longitude,
        categoryId: data.categoryId,
      },
    });

    return NextResponse.json(destination, { status: 201 });
  } catch (error) {
    console.error('Destination create error:', error);
    return NextResponse.json(
      { error: 'Failed to create destination' },
      { status: 500 }
    );
  }
}
