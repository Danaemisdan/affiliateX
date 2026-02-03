import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getGeoData } from '@/lib/geo';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const offerId = searchParams.get('oid');
    const affiliateId = searchParams.get('aid');

    if (!offerId || !affiliateId) {
        return new NextResponse("Missing Parameters", { status: 400 });
    }

    try {
        // 1. Verify Offer & Visibility
        const offer = await prisma.offer.findUnique({
            where: { id: offerId },
            include: {
                blockedAffiliates: true,
                allowedAffiliates: true
            }
        });

        if (!offer || offer.status !== 'ACTIVE') {
            return new NextResponse("Offer Unavailable", { status: 404 });
        }

        // 2. Check Permissions (Visibility Logic)
        if (offer.visibility === 'PRIVATE') {
            const isAllowed = offer.allowedAffiliates.some(a => a.id === affiliateId);
            if (!isAllowed) return new NextResponse("Unauthorized", { status: 403 });
        } else if (offer.visibility === 'PUBLIC') {
            const isBlocked = offer.blockedAffiliates.some(a => a.id === affiliateId);
            if (isBlocked) return new NextResponse("Unauthorized", { status: 403 });
        }

        // 3. Log the Click (With Geo Data)
        const ip = request.headers.get('x-forwarded-for') || '127.0.0.1';
        const geo = getGeoData(ip); // Use simulation for demo
        const userAgent = request.headers.get('user-agent') || 'Unknown';

        const click = await prisma.click.create({
            data: {
                offerId,
                affiliateId,
                ipAddress: ip,
                userAgent: userAgent,
                country: geo.country,
                region: geo.region,
                city: geo.city,
                device: userAgent.includes('Mobile') ? 'Mobile' : 'Desktop', // Simple detection
                os: 'Unknown' // Could parse UA further
            }
        });

        // 4. Update Stats
        await prisma.affiliate.update({
            where: { id: affiliateId },
            data: { totalClicks: { increment: 1 } }
        });

        // 5. Redirect to Offer URL
        // We append the click_id so the advertiser can postback correctly
        const redirectUrl = new URL(offer.url);
        redirectUrl.searchParams.set('click_id', click.id);
        redirectUrl.searchParams.set('aff_id', affiliateId);

        return NextResponse.redirect(redirectUrl.toString());

    } catch (error) {
        console.error("Tracking Error:", error);
        return new NextResponse("Internal Server Error", { status: 500 });
    }
}
