"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, XCircle, Clock } from "lucide-react";
import { useState, useEffect } from "react";

export default function ApplicationsPage() {
    const [applications, setApplications] = useState<any[]>([]);

    const fetchApps = () => {
        fetch('/api/offers/applications')
            .then(res => res.json())
            .then(data => { if (Array.isArray(data)) setApplications(data) });
    };

    useEffect(() => {
        fetchApps();
    }, []);

    const handleDecision = async (id: string, decision: 'APPROVED' | 'REJECTED') => {
        try {
            await fetch(`/api/offers/applications?id=${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: decision })
            });
            fetchApps();
        } catch (e) {
            console.error(e);
        }
    };

    return (
        <div className="p-8 space-y-8">
            <h2 className="text-3xl font-bold tracking-tight">Access Requests</h2>

            <div className="grid gap-4">
                {applications.map(app => (
                    <Card key={app.id} className="glass-card">
                        <CardContent className="p-6 flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="p-2 bg-zinc-800 rounded-full">
                                    <Clock className="h-5 w-5 text-amber-500" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">{app.affiliate.user.name}</h3>
                                    <p className="text-sm text-muted-foreground">Requesting access to: <span className="text-white font-medium">{app.offer.name}</span></p>
                                    <p className="text-xs text-zinc-500 mt-1">"{app.message || 'No message provided'}"</p>
                                </div>
                            </div>
                            {app.status === 'PENDING' ? (
                                <div className="flex gap-2">
                                    <Button size="sm" variant="outline" className="text-green-500 border-green-500/20 hover:bg-green-500/10" onClick={() => handleDecision(app.id, 'APPROVED')}>
                                        <CheckCircle className="h-4 w-4 mr-2" /> Approve
                                    </Button>
                                    <Button size="sm" variant="outline" className="text-red-500 border-red-500/20 hover:bg-red-500/10" onClick={() => handleDecision(app.id, 'REJECTED')}>
                                        <XCircle className="h-4 w-4 mr-2" /> Reject
                                    </Button>
                                </div>
                            ) : (
                                <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border ${app.status === 'APPROVED' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'}`}>
                                    {app.status === 'APPROVED' ? <CheckCircle className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
                                    {app.status}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                ))}
                {applications.length === 0 && <p className="text-center text-muted-foreground py-10">No pending applications.</p>}
            </div>
        </div>
    );
}
