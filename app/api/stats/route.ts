import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const [
            totalAffiliates,
            totalAdvertisers,
            totalOffers,
            totalEmployees,
            conversions,
        ] = await Promise.all([
            prisma.affiliate.count(),
            prisma.advertiser.count(),
            prisma.offer.count(),
            prisma.employee.count(),
            prisma.conversion.findMany({
                where: { status: 'APPROVED' },
                select: {
                    commission: true,
                },
            }),
        ]);

        const totalRevenue = conversions.reduce((sum, conv) => sum + conv.commission, 0);
        const activeConversions = await prisma.conversion.count({
            where: { status: 'PENDING' },
        });

        return NextResponse.json({
            totalAffiliates,
            totalAdvertisers,
            totalOffers,
            totalRevenue,
            activeConversions,
            totalEmployees,
        });
    } catch (error) {
        console.error('Error fetching stats:', error);
        return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
    }
}
