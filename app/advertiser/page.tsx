import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, MousePointerClick, TrendingUp } from "lucide-react";
import prisma from "@/lib/prisma";

export const dynamic = 'force-dynamic';

export default async function AdvertiserDashboardPage() {
    // TODO: Connect to real auth. For now, fetch the demo advertiser.
    const advertiser = await prisma.advertiser.findFirst({
        include: {
            user: true,
            offers: true
        }
    });

    if (!advertiser) {
        return <div className="p-8 text-white">Advertiser not found. Please seed the database.</div>;
    }

    return (
        <div className="p-8 space-y-8">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">Advertiser Performance</h2>
                <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">{advertiser.company}</span>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card className="glass-card border-none bg-zinc-900/50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                        <DollarSign className="h-4 w-4 text-emerald-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-emerald-500">
                            ${advertiser.totalSpent.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </div>
                        <p className="text-xs text-muted-foreground flex items-center mt-1">
                            <span className="text-emerald-500 flex items-center mr-1"><TrendingUp className="h-3 w-3" /> +8.5%</span> this week
                        </p>
                    </CardContent>
                </Card>

                <Card className="glass-card border-none bg-zinc-900/50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Conversions</CardTitle>
                        <MousePointerClick className="h-4 w-4 text-orange-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{advertiser.totalConversions}</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            Through {advertiser.offers.length} active offers
                        </p>
                    </CardContent>
                </Card>

                <Card className="glass-card border-none bg-zinc-900/50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Payouts Pending</CardTitle>
                        <DollarSign className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$12,450.00</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            Due in 7 days
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
