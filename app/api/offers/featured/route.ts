import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
    const body = await request.json();

    if (!body.id) return NextResponse.json({ error: "Missing ID" }, { status: 400 });

    const offer = await prisma.offer.update({
        where: { id: body.id },
        data: { isFeatured: body.isFeatured }
    });

    return NextResponse.json(offer);
}
