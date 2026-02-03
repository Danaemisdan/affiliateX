
import prisma from "@/lib/prisma";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import MyOffersView from "./my-offers-view";

export const dynamic = 'force-dynamic';

export default async function MyOffersPage() {
    const session = await auth();
    if (!session || !session.user || session.user.role !== 'AFFILIATE') {
        return redirect('/login');
    }

    const currentAffiliate = await prisma.affiliate.findUnique({
        where: { userId: session.user.id }
    });

    if (!currentAffiliate) {
        return <div className="p-8 text-white">Error: Affiliate profile not found.</div>;
    }

    const offers = await prisma.offer.findMany({
        where: {
            status: 'ACTIVE',
            OR: [
                { visibility: 'PUBLIC' },
                {
                    visibility: 'PRIVATE',
                    allowedAffiliates: { some: { id: currentAffiliate.id } }
                }
            ],
            blockedAffiliates: { none: { id: currentAffiliate.id } }
        },
        orderBy: { createdAt: 'desc' }
    });

    return <MyOffersView offers={offers} affiliateId={currentAffiliate.id} />;
}
