
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import prisma from "@/lib/prisma";
import { WorldMap } from "@/components/WorldMap";

export const dynamic = 'force-dynamic';

export default async function ReportsPage() {
    // 1. Fetch Aggregated Stats by Country
    const clicksByCountry = await prisma.click.groupBy({
        by: ['country'],
        _count: { id: true },
        orderBy: {
            _count: { id: 'desc' }
        },
        take: 5
    });

    // 2. Fetch Aggregated Stats by City (New requirement)
    // Note: City field is nullable, we filter out nulls naturally or deal with them
    const clicksByCity = await prisma.click.groupBy({
        by: ['city', 'country'],
        _count: { id: true },
        where: { city: { not: null } },
        orderBy: {
            _count: { id: 'desc' }
        },
        take: 5
    });

    // 3. Conversions by Offer
    const topOffers = await prisma.conversion.groupBy({
        by: ['offerId'],
        _sum: { amount: true, commission: true },
        _count: { id: true },
        orderBy: {
            _sum: { amount: 'desc' }
        },
        take: 5
    });

    // Helper: fetch offer names for the IDs
    const offerNames = await prisma.offer.findMany({
        where: { id: { in: topOffers.map(o => o.offerId) } },
        select: { id: true, name: true }
    });
    const offerMap = Object.fromEntries(offerNames.map(o => [o.id, o.name]));

    return (
        <div className="p-8 space-y-8">
            <h2 className="text-3xl font-bold tracking-tight">Performance Reports</h2>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {/* Top Countries */}
                <Card>
                    <CardHeader>
                        <CardTitle>Top Countries</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-4">
                            {clicksByCountry.length === 0 && <li className="text-muted-foreground">No data recorded.</li>}
                            {clicksByCountry.map((item, i) => (
                                <li key={i} className="flex justify-between items-center border-b border-border/50 pb-2">
                                    <span className="font-medium">{item.country || 'Unknown'}</span>
                                    <span className="font-bold">{item._count.id} clicks</span>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>

                {/* Top Cities */}
                <Card>
                    <CardHeader>
                        <CardTitle>Top Cities</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-4">
                            {clicksByCity.length === 0 && <li className="text-muted-foreground">No data recorded.</li>}
                            {clicksByCity.map((item, i) => (
                                <li key={i} className="flex justify-between items-center border-b border-border/50 pb-2">
                                    <div className="flex flex-col">
                                        <span className="font-medium">{item.city}</span>
                                        <span className="text-xs text-muted-foreground">{item.country}</span>
                                    </div>
                                    <span className="font-bold">{item._count.id} clicks</span>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>

                {/* Top Offers */}
                <Card>
                    <CardHeader>
                        <CardTitle>Top Offers (Revenue)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-4">
                            {topOffers.length === 0 && <li className="text-muted-foreground">No data recorded.</li>}
                            {topOffers.map((item, i) => (
                                <li key={i} className="flex justify-between items-center border-b border-border/50 pb-2">
                                    <div className="flex flex-col">
                                        <span className="font-medium">{offerMap[item.offerId] || 'Unknown Offer'}</span>
                                        <span className="text-xs text-muted-foreground">{item._count.id} conversions</span>
                                    </div>
                                    <span className="font-bold text-emerald-400">${item._sum.amount?.toFixed(2)}</span>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
