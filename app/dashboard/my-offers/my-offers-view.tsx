
"use client"

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link as LinkIcon, Copy, ExternalLink, AlertCircle } from "lucide-react";

export default function MyOffersView({ offers, affiliateId }: { offers: any[], affiliateId: string }) {

    const copyLink = (offerId: string) => {
        const link = `${window.location.origin}/api/track?oid=${offerId}&aid=${affiliateId}`;
        navigator.clipboard.writeText(link);
        alert("Tracking link copied!");
    };

    return (
        <div className="p-8 space-y-8">
            <h2 className="text-3xl font-bold tracking-tight">My Offers</h2>
            <p className="text-muted-foreground">Offers you have access to promote.</p>

            <div className="grid gap-4">
                {offers.map(offer => (
                    <Card key={offer.id} className="glass-card">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="font-semibold text-lg">{offer.name}</h3>
                                    <p className="text-sm text-zinc-400">{offer.category} • ${offer.commission} payout</p>
                                </div>
                                <div className="flex gap-2">
                                    <Button size="sm" onClick={() => copyLink(offer.id)}>
                                        <Copy className="h-4 w-4 mr-2" />
                                        Copy Link
                                    </Button>
                                    {offer.customLink && (
                                        <a href={offer.customLink} target="_blank">
                                            <Button variant="outline" size="sm">
                                                <ExternalLink className="h-4 w-4 mr-2" />
                                                Preview
                                            </Button>
                                        </a>
                                    )}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
                {offers.length === 0 && (
                    <div className="text-center py-12 text-muted-foreground border border-dashed border-white/10 rounded-lg">
                        No approved offers found. Request access in the Marketplace.
                    </div>
                )}
            </div>
        </div>
    );
}
