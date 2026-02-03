"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Star } from "lucide-react";
import { useState, useEffect } from "react";

export default function FeaturedOffersPage() {
    const [offers, setOffers] = useState<any[]>([]);

    const fetchOffers = () => {
        fetch('/api/offers')
            .then(res => res.json())
            .then(data => { if (Array.isArray(data)) setOffers(data) });
    };

    useEffect(() => {
        fetchOffers();
    }, []);

    const toggleFeatured = async (id: string, currentStatus: boolean) => {
        try {
            await fetch(`/api/offers/featured`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id, isFeatured: !currentStatus })
            });
            fetchOffers(); // Refresh
        } catch (e) {
            console.error(e);
        }
    };

    // Sort featured first
    const sortedOffers = [...offers].sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));

    return (
        <div className="p-8 space-y-8">
            <h2 className="text-3xl font-bold tracking-tight">Featured Offers</h2>
            <p className="text-muted-foreground">Select offers to highlight on the affiliate dashboard homepage.</p>

            <div className="grid gap-4">
                {sortedOffers.map(offer => (
                    <Card key={offer.id} className={`transition-all ${offer.isFeatured ? 'border-amber-500/50 bg-amber-500/5' : 'glass-card opacity-80 hover:opacity-100'}`}>
                        <CardContent className="p-4 flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className={`p-2 rounded-lg ${offer.isFeatured ? 'bg-amber-500 text-black' : 'bg-zinc-800 text-zinc-500'}`}>
                                    <Star className="h-5 w-5 fill-current" />
                                </div>
                                <div>
                                    <h3 className="font-semibold">{offer.title}</h3>
                                    <p className="text-xs text-muted-foreground">Payout: ${offer.payout}</p>
                                </div>
                            </div>
                            <Button
                                variant={offer.isFeatured ? "default" : "outline"}
                                className={offer.isFeatured ? "bg-amber-500 hover:bg-amber-600 text-black" : ""}
                                onClick={() => toggleFeatured(offer.id, offer.isFeatured)}
                            >
                                {offer.isFeatured ? "Featured" : "Set as Featured"}
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
