import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const links = await prisma.smartLink.findMany({
            include: {
                affiliate: {
                    include: { user: true }
                },
                offers: true
            },
            orderBy: { createdAt: 'desc' }
        });
        return NextResponse.json(links);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();

        const link = await prisma.smartLink.create({
            data: {
                name: body.name,
                affiliateId: body.affiliateId,
                offers: {
                    connect: body.offerIds.map((id: string) => ({ id }))
                }
            }
        });

        return NextResponse.json(link);
    } catch (error) {
        return NextResponse.json({ error: "Failed to create" }, { status: 500 });
    }
}
