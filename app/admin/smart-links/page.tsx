"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link as LinkIcon, Plus } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function SmartLinksPage() {
    const [links, setLinks] = useState<any[]>([]);

    useEffect(() => {
        fetch('/api/smart-links')
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) setLinks(data);
            });
    }, []);

    return (
        <div className="p-8 space-y-8">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                    <h2 className="text-3xl font-bold tracking-tight">Smart Links</h2>
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-500 text-xs font-medium border border-amber-500/20">
                        {links.length} Active
                    </span>
                </div>
                <Link href="/admin/smart-links/new">
                    <Button className="bg-amber-600 hover:bg-amber-700 text-white">
                        <Plus className="mr-2 h-4 w-4" /> Create Smart Link
                    </Button>
                </Link>
            </div>

            <div className="grid gap-4">
                {links.map(link => (
                    <Card key={link.id} className="glass-card hover:bg-white/5 transition-colors">
                        <CardContent className="p-6 flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="p-2 bg-amber-500/10 rounded-lg">
                                    <LinkIcon className="h-6 w-6 text-amber-500" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">{link.name}</h3>
                                    <p className="text-sm text-zinc-400">Affiliate: {link.affiliate.user.name} • Rotating {link.offers.length} Offers</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-4">
                                <div className="text-right mr-4">
                                    <p className="text-xs text-muted-foreground">Tracking URL</p>
                                    <code className="text-xs bg-zinc-950 px-2 py-1 rounded select-all">/api/smart-link/{link.id}</code>
                                </div>
                                <Button variant="outline" size="sm">Manage</Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
            {links.length === 0 && (
                <div className="text-center py-12 text-muted-foreground border border-dashed border-white/10 rounded-lg">
                    No Smart Links found. Create one to start optimizing traffic.
                </div>
            )}
        </div>
    );
}
