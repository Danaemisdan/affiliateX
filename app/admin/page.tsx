import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import prisma from "@/lib/prisma";
import { Users, Briefcase, ShoppingBag, DollarSign, ArrowUpRight } from "lucide-react";

export const dynamic = 'force-dynamic';

async function getDashboardStats() {
    const [
        totalAffiliates,
        totalAdvertisers,
        totalOffers,
        conversions,
        recentUsers
    ] = await Promise.all([
        prisma.affiliate.count(),
        prisma.advertiser.count(),
        prisma.offer.count({ where: { status: 'ACTIVE' } }),
        prisma.conversion.findMany({
            where: { status: 'APPROVED' },
            select: { commission: true }
        }),
        prisma.user.findMany({
            orderBy: { createdAt: 'desc' },
            take: 5,
            select: { email: true, createdAt: true, role: true }
        })
    ]);

    const totalRevenue = conversions.reduce((sum, conv) => sum + conv.commission, 0);

    return {
        totalAffiliates,
        totalAdvertisers,
        totalOffers,
        totalRevenue,
        recentUsers
    };
}

export default async function AdminDashboardPage() {
    const stats = await getDashboardStats();

    return (
        <div className="p-8 space-y-8">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">Dashboard Overview</h2>
                <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">Admin View</span>
                </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card className="glass-card border-none bg-zinc-900/50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                        <DollarSign className="h-4 w-4 text-emerald-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-emerald-500">${stats.totalRevenue.toLocaleString()}</div>
                        <p className="text-xs text-muted-foreground flex items-center mt-1">
                            <span className="text-emerald-500 flex items-center mr-1"><ArrowUpRight className="h-3 w-3" /> +20.1%</span> from last month
                        </p>
                    </CardContent>
                </Card>

                <Card className="glass-card border-none bg-zinc-900/50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Affiliates</CardTitle>
                        <Users className="h-4 w-4 text-pink-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.totalAffiliates}</div>
                        <p className="text-xs text-muted-foreground flex items-center mt-1">
                            <span className="text-emerald-500 flex items-center mr-1"><ArrowUpRight className="h-3 w-3" /> +12</span> this week
                        </p>
                    </CardContent>
                </Card>

                <Card className="glass-card border-none bg-zinc-900/50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Advertisers</CardTitle>
                        <Briefcase className="h-4 w-4 text-orange-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.totalAdvertisers}</div>
                        <p className="text-xs text-muted-foreground flex items-center mt-1">
                            <span className="text-emerald-500 flex items-center mr-1"><ArrowUpRight className="h-3 w-3" /> +3</span> new partners
                        </p>
                    </CardContent>
                </Card>

                <Card className="glass-card border-none bg-zinc-900/50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Offers</CardTitle>
                        <ShoppingBag className="h-4 w-4 text-violet-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.totalOffers}</div>
                        <p className="text-xs text-muted-foreground flex items-center mt-1">
                            <span className="text-emerald-500 flex items-center mr-1"><ArrowUpRight className="h-3 w-3" /> +4</span> added today
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Main Content Area - Charts/Tables placeholder */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4 glass-card">
                    <CardHeader>
                        <CardTitle>Recent Revenue</CardTitle>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <div className="h-[200px] flex items-center justify-center text-muted-foreground">
                            Revenue Chart Placeholder (Chart.js / Recharts)
                        </div>
                    </CardContent>
                </Card>
                <Card className="col-span-3 glass-card">
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                        <CardDescription>
                            Recent affiliate sign ups.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {stats.recentUsers.map((user, i) => (
                                <div key={i} className="flex items-center">
                                    <div className="ml-4 space-y-1">
                                        <p className="text-sm font-medium leading-none">New {user.role.charAt(0) + user.role.slice(1).toLowerCase()} Signed Up</p>
                                        <p className="text-sm text-muted-foreground">
                                            {user.email}
                                        </p>
                                    </div>
                                    <div className="ml-auto font-medium text-xs text-muted-foreground">
                                        {new Date(user.createdAt).toLocaleDateString()}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
