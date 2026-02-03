import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import prisma from "@/lib/prisma";
import { DollarSign, ShoppingBag, Users, Globe, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Input } from "@/components/ui/input";

export const dynamic = 'force-dynamic';

async function getData() {
    // Parallel fetching
    const [
        totalAffiliates,
        totalOffers,
        conversions,
        offers
    ] = await Promise.all([
        prisma.affiliate.count(),
        prisma.offer.count({ where: { status: 'ACTIVE' } }),
        prisma.conversion.findMany({
            where: { status: 'APPROVED' },
            select: { commission: true }
        }),
        prisma.offer.findMany({
            where: { status: 'ACTIVE' },
            orderBy: { createdAt: 'desc' }
        })
    ]);

    const totalRevenue = conversions.reduce((sum, conv) => sum + conv.commission, 0);

    return {
        stats: {
            totalAffiliates,
            totalOffers,
            totalRevenue
        },
        offers
    };
}

export default async function EmployeeDashboardPage() {
    const { stats, offers } = await getData();

    return (
        <div className="p-8 space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Employee Portal</h2>
                    <p className="text-muted-foreground">Internal overview and offer monitoring.</p>
                </div>
                <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">Logged in as Sarah Smith (Manager)</span>
                </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card className="glass-card border-none bg-zinc-900/50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Platform Revenue</CardTitle>
                        <DollarSign className="h-4 w-4 text-emerald-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-emerald-500">${stats.totalRevenue.toLocaleString()}</div>
                    </CardContent>
                </Card>

                <Card className="glass-card border-none bg-zinc-900/50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Affiliates</CardTitle>
                        <Users className="h-4 w-4 text-pink-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.totalAffiliates}</div>
                    </CardContent>
                </Card>

                <Card className="glass-card border-none bg-zinc-900/50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Offers</CardTitle>
                        <ShoppingBag className="h-4 w-4 text-violet-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.totalOffers}</div>
                    </CardContent>
                </Card>
            </div>

            {/* Offers Read-Only View */}
            <Card className="glass-card">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle>Live Offers</CardTitle>
                            <CardDescription>
                                Monitor active marketplace offers.
                            </CardDescription>
                        </div>
                        <div className="flex w-full max-w-sm items-center space-x-2">
                            <Input placeholder="Search offers..." className="w-[300px]" />
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {offers.map((offer) => (
                            <div key={offer.id} className="grid grid-cols-12 items-center gap-4 p-4 rounded-lg bg-zinc-900/30 border border-white/5">
                                <div className="col-span-4 flex items-center space-x-4">
                                    <div className="h-10 w-10 rounded-lg bg-zinc-800 flex items-center justify-center border border-white/10">
                                        <span className="text-xs font-bold text-muted-foreground">{offer.sku.substring(0, 3)}</span>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-white">{offer.name}</h4>
                                        <div className="flex items-center text-xs text-muted-foreground gap-2">
                                            {offer.domain && <span className="flex items-center gap-1"><Globe className="h-3 w-3" /> {offer.domain}</span>}
                                        </div>
                                    </div>
                                </div>
                                <div className="col-span-2 text-sm text-muted-foreground">
                                    Sku: <span className="font-mono text-zinc-300">{offer.sku}</span>
                                </div>
                                <div className="col-span-2 text-sm font-medium text-emerald-500">
                                    ${offer.commission}
                                </div>
                                <div className="col-span-2 text-sm">
                                    {offer.customLink && (
                                        <a href={offer.customLink} target="_blank" className="flex items-center text-xs text-sky-400 hover:underline">
                                            Direct Link <ExternalLink className="h-3 w-3 ml-1" />
                                        </a>
                                    )}
                                </div>
                                <div className="col-span-2 flex justify-end">
                                    <Button variant="outline" size="sm">Details</Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
