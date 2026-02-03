import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
    const categories = await prisma.offerCategory.findMany({ orderBy: { name: 'asc' } });
    return NextResponse.json(categories);
}

export async function POST(request: Request) {
    const body = await request.json();
    try {
        const cat = await prisma.offerCategory.create({
            data: {
                name: body.name,
                slug: body.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
            }
        });
        return NextResponse.json(cat);
    } catch (e) {
        return NextResponse.json({ error: "Create failed" }, { status: 500 });
    }
}

export async function DELETE(request: Request) {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: "Missing ID" }, { status: 400 });

    await prisma.offerCategory.delete({ where: { id } });
    return NextResponse.json({ success: true });
}
