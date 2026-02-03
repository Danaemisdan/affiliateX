import prisma from "@/lib/prisma";
import MarketplaceView from "./marketplace-view";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export const dynamic = 'force-dynamic';

export default async function MarketplacePage() {
    const session = await auth();
    if (!session || !session.user || session.user.role !== 'AFFILIATE') {
        return redirect('/login');
    }

    const currentAffiliate = await prisma.affiliate.findUnique({
        where: { userId: session.user.id }
    });

    if (!currentAffiliate) {
        return <div className="p-8 text-white">Error: Affiliate profile not found for user {session.user.email}</div>;
    }

    const offers = await prisma.offer.findMany({
        where: {
            status: 'ACTIVE',
            AND: [
                {
                    OR: [
                        { visibility: 'PUBLIC' },
                        {
                            visibility: 'PRIVATE',
                            allowedAffiliates: { some: { id: currentAffiliate.id } }
                        }
                    ]
                },
                {
                    blockedAffiliates: { none: { id: currentAffiliate.id } }
                }
            ]
        },
        orderBy: { createdAt: 'desc' },
        include: {
            _count: { select: { clicks: true, conversions: true } },
            allowedAffiliates: { where: { id: currentAffiliate.id } } // Check if THIS affiliate is allowed
        }
    });

    // Map Prisma data to expected interface if needed
    const mappedOffers = offers.map(o => ({
        id: o.id,
        title: o.name,
        description: o.description,
        payout: o.commission,
        currency: 'USD',
        logo: o.logo || '',
        sku: o.sku,
        category: o.category,
        conversionRate: o._count.clicks > 0 ? (o._count.conversions / o._count.clicks) * 100 : 0,
        active: o.status === 'ACTIVE',
        domain: o.domain || '',
        customLink: o.customLink || '',
        totalEarnings: o._count.conversions * o.commission,
        activeUsers: o._count.clicks,
        advertiserId: o.advertiserId,
        visibility: o.visibility,
        isAllowed: o.visibility === 'PUBLIC' || (o.allowedAffiliates && o.allowedAffiliates.length > 0)
    }));

    return (
        <div className="p-8 space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Marketplace</h2>
                    <p className="text-muted-foreground">Explore high-converting offers to promote.</p>
                </div>
            </div>

            <MarketplaceView initialOffers={mappedOffers} currentAffiliateId={currentAffiliate.id} />
        </div>
    );
}
