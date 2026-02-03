"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link as LinkIcon, ExternalLink, Copy } from "lucide-react";
import { useState, useEffect } from "react";

export default function AffiliateSmartLinks() {
    const [links, setLinks] = useState<any[]>([]);

    useEffect(() => {
        // Fetch smart links assigned to this affiliate (mocked for now as we don't have auth context in this simple fetch)
        // In real app: fetch('/api/affiliate/smart-links') which gets ID from session
        // For demo, we'll hit the main endpoint and filter client-side or assume endpoint handles it
        fetch('/api/smart-links')
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) setLinks(data);
            });
    }, []);

    return (
        <div className="p-8 space-y-8">
            <h2 className="text-3xl font-bold tracking-tight">My Smart Links</h2>
            <p className="text-muted-foreground">Smart links automatically rotate offers to maximize your revenue.</p>

            <div className="grid gap-4">
                {links.map(link => (
                    <Card key={link.id} className="glass-card hover:bg-white/5 transition-colors">
                        <CardContent className="p-6 flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="p-3 bg-amber-500/10 rounded-xl">
                                    <LinkIcon className="h-6 w-6 text-amber-500" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">{link.name}</h3>
                                    <p className="text-sm text-zinc-400">Rotates {link.offers?.length || 0} Offers</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-4">
                                <div className="flex items-center gap-2 bg-zinc-950 px-3 py-2 rounded-md border border-white/5">
                                    <code className="text-xs text-zinc-300">http://localhost:3000/api/smart-link/{link.id}</code>
                                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => navigator.clipboard.writeText(`http://localhost:3000/api/smart-link/${link.id}`)}>
                                        <Copy className="h-3 w-3" />
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
                {links.length === 0 && (
                    <div className="text-center py-12 text-muted-foreground border border-dashed border-white/10 rounded-lg">
                        No Smart Links assigned yet. Contact your manager.
                    </div>
                )}
            </div>
        </div>
    );
}
