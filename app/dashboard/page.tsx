import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, MousePointerClick, ArrowUpRight, CheckCircle2 } from "lucide-react";
import prisma from "@/lib/prisma";

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
    // TODO: Connect to real auth. For now, fetch the demo affiliate.
    const affiliate = await prisma.affiliate.findFirst({
        include: {
            user: true,
        }
    });

    // Calculate real-time stats from the database
    const [clickCount, conversionMetrics] = await Promise.all([
        prisma.click.count({ where: { affiliateId: affiliate?.id } }),
        prisma.conversion.aggregate({
            where: {
                affiliateId: affiliate?.id,
                status: 'APPROVED'
            },
            _sum: { commission: true },
            _count: { id: true }
        })
    ]);

    const totalEarnings = conversionMetrics._sum.commission || 0;
    const conversionCount = conversionMetrics._count.id || 0;
    const conversionRate = clickCount > 0 ? (conversionCount / clickCount) * 100 : 0;

    if (!affiliate) {
        return <div className="p-8 text-white">Affiliate not found. Please seed the database.</div>;
    }

    return (
        <div className="p-8 space-y-8">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">Overview</h2>
                <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">Welcome back, {affiliate.user.name}</span>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card className="glass-card border-none bg-zinc-900/50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
                        <DollarSign className="h-4 w-4 text-emerald-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-emerald-500">
                            ${totalEarnings.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </div>
                        <p className="text-xs text-muted-foreground flex items-center mt-1">
                            <span className="text-emerald-500 flex items-center mr-1">Live Data</span> from approved conversions
                        </p>
                    </CardContent>
                </Card>

                <Card className="glass-card border-none bg-zinc-900/50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Clicks</CardTitle>
                        <MousePointerClick className="h-4 w-4 text-sky-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{clickCount}</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            Total tracked clicks
                        </p>
                    </CardContent>
                </Card>

                <Card className="glass-card border-none bg-zinc-900/50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Conversions</CardTitle>
                        <CheckCircle2 className="h-4 w-4 text-violet-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{conversionCount}</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            {conversionRate.toFixed(2)}% Conversion Rate
                        </p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4 glass-card">
                    <CardHeader>
                        <CardTitle>Earnings History</CardTitle>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <div className="h-[200px] flex items-center justify-center text-muted-foreground bg-zinc-900/20 rounded-md border border-dashed border-white/10">
                            Chart requires client-side library (Recharts)
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
