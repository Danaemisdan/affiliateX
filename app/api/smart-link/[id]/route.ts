
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

export async function GET(request: Request, props: { params: Promise<{ id: string }> }) {
    const params = await props.params;
    try {
        const id = params.id;

        const smartLink = await prisma.smartLink.findUnique({
            where: { id },
            include: { offers: { where: { status: 'ACTIVE' } } }
        });

        if (!smartLink || smartLink.offers.length === 0) {
            return new NextResponse("Smart Link not found or has no active offers", { status: 404 });
        }

        // Logic: specific rotation (Round Robin) or Random.
        // For MVP: Random
        const randomOffer = smartLink.offers[Math.floor(Math.random() * smartLink.offers.length)];

        // Redirect to the main tracking route
        // We pass the Offer ID and Affiliate ID
        const trackingUrl = new URL('/api/track', request.url);
        trackingUrl.searchParams.set('oid', randomOffer.id);
        trackingUrl.searchParams.set('aid', smartLink.affiliateId);

        // Optional: Pass smart link ID for advanced tracking if we add it later
        // trackingUrl.searchParams.set('sl', smartLink.id);

        return NextResponse.redirect(trackingUrl);

    } catch (error) {
        console.error("Smart Link Error:", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}
