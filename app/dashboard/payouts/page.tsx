"use client"

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, TrendingUp, Calendar } from "lucide-react";
import { useState, useEffect } from "react";

export default function PayoutsPage() {
    const [conversions, setConversions] = useState<any[]>([]);
    const [stats, setStats] = useState({ total: 0, pending: 0, paid: 0 });

    useEffect(() => {
        // Fetch affiliate's conversions
        fetch('/api/affiliates')
            .then(res => res.json())
            .then(affiliates => {
                // In real app: fetch(`/api/conversions?affiliateId=${affiliates[0].id}`)
                // For demo, calculate from affiliate stats
                if (affiliates[0]) {
                    setStats({
                        total: affiliates[0].totalEarnings || 0,
                        pending: affiliates[0].totalEarnings * 0.3 || 0,
                        paid: affiliates[0].totalEarnings * 0.7 || 0
                    });
                }
            });
    }, []);

    return (
        <div className="p-8 space-y-8">
            <h2 className="text-3xl font-bold tracking-tight">Payouts</h2>
            <p className="text-muted-foreground">Track your earnings and payment history.</p>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="glass-card">
                    <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-emerald-500/10 rounded-xl">
                                <DollarSign className="h-6 w-6 text-emerald-500" />
                            </div>
                            <div>
                                <p className="text-sm text-zinc-400">Total Earnings</p>
                                <p className="text-2xl font-bold">${stats.total.toFixed(2)}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="glass-card">
                    <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-amber-500/10 rounded-xl">
                                <TrendingUp className="h-6 w-6 text-amber-500" />
                            </div>
                            <div>
                                <p className="text-sm text-zinc-400">Pending</p>
                                <p className="text-2xl font-bold">${stats.pending.toFixed(2)}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="glass-card">
                    <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-blue-500/10 rounded-xl">
                                <Calendar className="h-6 w-6 text-blue-500" />
                            </div>
                            <div>
                                <p className="text-sm text-zinc-400">Paid Out</p>
                                <p className="text-2xl font-bold">${stats.paid.toFixed(2)}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Payment History */}
            <Card className="glass-card">
                <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-4">Payment History</h3>
                    <div className="text-center py-12 text-muted-foreground">
                        No payment history yet. Earnings are paid out monthly.
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
