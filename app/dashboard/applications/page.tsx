"use client"

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, Clock, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ApplicationStatusPage() {
    const [apps, setApps] = useState<any[]>([]);

    useEffect(() => {
        // Fetch applications for this affiliate
        // Mocking with the main endpoint for now as we lack auth context in this demo
        fetch('/api/offers/applications')
            .then(res => res.json())
            .then(data => { if (Array.isArray(data)) setApps(data) });
    }, []);

    return (
        <div className="p-8 space-y-8">
            <h2 className="text-3xl font-bold tracking-tight">Access Requests</h2>
            <p className="text-muted-foreground">Status of your applications for private offers.</p>

            <div className="grid gap-4">
                {apps.map(app => (
                    <Card key={app.id} className="glass-card">
                        <CardContent className="p-6 flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="p-3 bg-zinc-800 rounded-xl">
                                    <Clock className="h-6 w-6 text-zinc-400" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">{app.offer?.name || "Offer #" + app.offerId}</h3>
                                    <p className="text-sm text-zinc-400">Submitted on {new Date(app.createdAt).toLocaleDateString()}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <Badge variant={app.status === 'APPROVED' ? 'default' : app.status === 'REJECTED' ? 'destructive' : 'secondary'}
                                    className={`px-3 py-1 ${app.status === 'APPROVED' ? 'bg-emerald-500/20 text-emerald-400' : ''}`}>
                                    {app.status === 'APPROVED' && <CheckCircle className="h-3 w-3 mr-1" />}
                                    {app.status === 'REJECTED' && <XCircle className="h-3 w-3 mr-1" />}
                                    {app.status}
                                </Badge>

                                {app.status === 'APPROVED' && (
                                    <Link href={`/dashboard/marketplace`}>
                                        <Button size="sm" variant="outline">
                                            Get Link <ArrowRight className="h-4 w-4 ml-2" />
                                        </Button>
                                    </Link>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                ))}
                {apps.length === 0 && (
                    <div className="text-center py-12 text-muted-foreground border border-dashed border-white/10 rounded-lg">
                        You have no pending applications.
                    </div>
                )}
            </div>
        </div>
    );
}
