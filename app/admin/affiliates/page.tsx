import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import prisma from "@/lib/prisma";
import { Search, MoreVertical, Mail, DollarSign } from "lucide-react";
import { Input } from "@/components/ui/input";

export const dynamic = 'force-dynamic';

export default async function AffiliatesPage() {
    const affiliates = await prisma.affiliate.findMany({
        include: { user: true }
    });

    // Remap for UI
    const mappedAffiliates = affiliates.map(a => ({
        id: a.id,
        name: a.user.name,
        email: a.user.email,
        balance: 0, // Not in schema yet, using placeholder or calculated
        generatedRevenue: a.totalEarnings
    }));

    return (
        <div className="p-8 space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Affiliates</h2>
                    <p className="text-muted-foreground">Manage your affiliate partners.</p>
                </div>
                <Button variant="outline">Export CSV</Button>
            </div>

            <Card className="glass-card">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle>Registered Affiliates ({mappedAffiliates.length})</CardTitle>
                        </div>
                        <div className="flex w-full max-w-sm items-center space-x-2">
                            <Input placeholder="Search emails..." className="w-[300px]" />
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {mappedAffiliates.map((affiliate) => (
                            <div key={affiliate.id} className="flex items-center justify-between p-4 rounded-lg bg-zinc-900/30 border border-white/5">
                                <div className="flex items-center gap-4">
                                    <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                                        {affiliate.name.substring(0, 2).toUpperCase()}
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-white">{affiliate.name}</h4>
                                        <div className="flex items-center text-xs text-muted-foreground">
                                            <Mail className="h-3 w-3 mr-1" />
                                            {affiliate.email}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-8">
                                    <div className="text-center">
                                        <p className="text-xs text-muted-foreground">Balance</p>
                                        <p className="font-mono font-medium">${affiliate.balance}</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-xs text-muted-foreground">Revenue Generated</p>
                                        <p className="font-mono font-medium text-emerald-500">${affiliate.generatedRevenue}</p>
                                    </div>
                                    <Button variant="ghost" size="icon">
                                        <MoreVertical className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
