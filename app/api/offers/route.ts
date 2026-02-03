import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const offers = await prisma.offer.findMany({
            where: { status: 'ACTIVE' },
            include: {
                advertiser: {
                    include: {
                        user: {
                            select: {
                                name: true,
                                email: true,
                            },
                        },
                    },
                },
                _count: {
                    select: {
                        clicks: true,
                        conversions: true,
                    },
                },
            },
            orderBy: { createdAt: 'desc' },
        });

        // Transform to match frontend expectations
        const transformedOffers = offers.map((offer) => ({
            id: offer.id,
            title: offer.name,
            description: offer.description,
            payout: offer.commission,
            currency: 'USD',
            logo: offer.logo || 'https://generated.vusercontent.net/placeholder.svg',
            sku: offer.sku,
            category: offer.category,
            conversionRate: offer._count.conversions > 0
                ? (offer._count.conversions / offer._count.clicks) * 100
                : 0,
            advertiserId: offer.advertiserId,
            active: offer.status === 'ACTIVE',
            domain: offer.domain,
            customLink: offer.customLink,
            totalEarnings: offer._count.conversions * offer.commission,
            activeUsers: offer._count.clicks,
        }));

        return NextResponse.json(transformedOffers);
    } catch (error) {
        console.error('Error fetching offers:', error);
        return NextResponse.json({ error: 'Failed to fetch offers' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // For demo, ensure we have an advertiser ID. If not provided, use the first one.
        let advertiserId = body.advertiserId;
        if (!advertiserId) {
            const adv = await prisma.advertiser.findFirst();
            if (adv) advertiserId = adv.id;
            else return NextResponse.json({ error: 'No advertiser found to link offer to' }, { status: 400 });
        }

        const offer = await prisma.offer.create({
            data: {
                name: body.name,
                description: body.description,
                logo: body.logo,
                category: body.category,
                commission: parseFloat(body.commission),
                conversionType: body.conversionType || 'CPA',
                status: 'ACTIVE',
                url: body.url,
                sku: body.sku,
                domain: body.domain,
                customLink: body.customLink,
                advertiserId: advertiserId,
                visibility: body.visibility || 'PUBLIC',
                allowedAffiliates: body.visibility === 'PRIVATE' && body.allowedIds?.length ? {
                    connect: body.allowedIds.map((id: string) => ({ id }))
                } : undefined,
                blockedAffiliates: body.visibility === 'PUBLIC' && body.blockedIds?.length ? {
                    connect: body.blockedIds.map((id: string) => ({ id }))
                } : undefined,
            },
        });

        return NextResponse.json(offer, { status: 201 });
    } catch (error) {
        console.error('Error creating offer:', error);
        return NextResponse.json({ error: 'Failed to create offer' }, { status: 500 });
    }
}
