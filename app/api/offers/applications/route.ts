import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const apps = await prisma.offerApplication.findMany({
            include: {
                affiliate: { include: { user: true } },
                offer: true
            },
            orderBy: { createdAt: 'desc' }
        });
        return NextResponse.json(apps);
    } catch (e) {
        return NextResponse.json({ error: "Fetch failed" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { offerId, affiliateId, message } = body;

        if (!offerId || !affiliateId) {
            return NextResponse.json({ error: "Missing offerId or affiliateId" }, { status: 400 });
        }

        // Check if application already exists
        const existing = await prisma.offerApplication.findUnique({
            where: {
                offerId_affiliateId: { offerId, affiliateId }
            }
        });

        if (existing) {
            return NextResponse.json({ error: "Application already exists" }, { status: 409 });
        }

        const application = await prisma.offerApplication.create({
            data: {
                offerId,
                affiliateId,
                message: message || null,
                status: 'PENDING'
            }
        });

        return NextResponse.json(application, { status: 201 });
    } catch (e) {
        console.error("Application creation error:", e);
        return NextResponse.json({ error: "Failed to create application" }, { status: 500 });
    }
}

export async function PATCH(request: Request) {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const body = await request.json();

    if (!id) return NextResponse.json({ error: "Missing ID" }, { status: 400 });

    const app = await prisma.offerApplication.update({
        where: { id },
        data: { status: body.status }
    });

    // If approved, add to allowedAffiliates of the offer
    if (body.status === 'APPROVED') {
        await prisma.offer.update({
            where: { id: app.offerId },
            data: {
                allowedAffiliates: {
                    connect: { id: app.affiliateId }
                }
            }
        });
    }

    return NextResponse.json({ success: true });
}
