import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const affiliates = await prisma.affiliate.findMany({
            include: { user: { select: { name: true, email: true } } }
        });
        // Transform for UI
        const formatted = affiliates.map(a => ({
            id: a.id,
            name: a.user.name,
            email: a.user.email,
            status: 'ACTIVE', // Mock status
            earnings: a.totalEarnings,
            clicks: a.totalClicks
        }));
        return NextResponse.json(formatted);
    } catch (e) {
        return NextResponse.json([]);
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Create User + Affiliate Profile
        const user = await prisma.user.create({
            data: {
                name: body.name,
                email: body.email,
                password: body.password, // In prod, hash this
                role: 'AFFILIATE',
                affiliate: {
                    create: {
                        website: body.website,
                        phone: body.phone,
                    }
                }
            }
        });

        return NextResponse.json({ success: true, id: user.id });
    } catch (error) {
        console.error("Create Affiliate Error:", error);
        return NextResponse.json({ error: "Creation failed (Email might be taken)" }, { status: 400 });
    }
}
