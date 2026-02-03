"use client"

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Link as LinkIcon, ExternalLink, Globe } from "lucide-react";
import { FilterBar } from "@/components/filter-bar";

export type Offer = {
    id: string;
    title: string;
    description: string;
    payout: number;
    currency: string;
    logo: string;
    sku: string;
    category: string;
    conversionRate: number;
    active: boolean;
    domain: string;
    customLink: string;
    totalEarnings: number;
    activeUsers: number;
    advertiserId: string;
    visibility: string;
    isAllowed: boolean;
};

export default function MarketplaceView({ initialOffers, currentAffiliateId }: { initialOffers: Offer[], currentAffiliateId: string }) {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

    // Extract unique categories
    const categories = useMemo(() => {
        return Array.from(new Set(initialOffers.map(o => o.category))).sort();
    }, [initialOffers]);

    // Filter Logic
    const filteredOffers = useMemo(() => {
        return initialOffers.filter(offer => {
            const matchesSearch =
                offer.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                offer.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (offer.domain && offer.domain.toLowerCase().includes(searchTerm.toLowerCase()));

            const matchesCategory = selectedCategory ? offer.category === selectedCategory : true;

            return matchesSearch && matchesCategory;
        });
    }, [initialOffers, searchTerm, selectedCategory]);

    return (
        <div>
            <FilterBar
                categories={categories}
                onSearch={setSearchTerm}
                onCategorySelect={setSelectedCategory}
                selectedCategory={selectedCategory}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredOffers.map((offer) => (
                    <Card key={offer.id} className="flex flex-col h-full bg-zinc-900/40 border-white/10 hover:border-primary/30 transition-all duration-300">
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                {/* Logo Placeholder */}
                                <div className="h-12 w-12 rounded-lg bg-zinc-800 flex items-center justify-center border border-white/10 mb-4 overflow-hidden relative">
                                    {/* In real app, explicit Image component here */}
                                    <span className="text-xs font-bold text-muted-foreground z-10">{offer.sku.substring(0, 3)}</span>
                                    {/* Gradient background fallback */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent"></div>
                                </div>
                                <span className="text-xs font-medium px-2 py-1 rounded bg-zinc-800 text-zinc-300">{offer.category}</span>
                            </div>
                            <CardTitle className="flex items-center gap-2">
                                {offer.title}
                            </CardTitle>
                            <CardDescription className="line-clamp-2">{offer.description}</CardDescription>
                            {offer.domain && (
                                <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                                    <Globe className="h-3 w-3" /> {offer.domain}
                                </div>
                            )}
                        </CardHeader>
                        <CardContent className="flex-1 space-y-4">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Payout</span>
                                <span className="font-bold text-emerald-400 text-lg">${offer.payout}</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Conversion Rate</span>
                                <span className="font-medium text-white">{offer.conversionRate}%</span>
                            </div>
                            {offer.activeUsers !== undefined && (
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-muted-foreground">Active Users</span>
                                    <span className="font-mono text-xs">{offer.activeUsers}</span>
                                </div>
                            )}
                        </CardContent>
                        <CardFooter className="pt-4 flex flex-col gap-2">
                            <div className="w-full grid grid-cols-2 gap-2">
                                {offer.active ? (
                                    offer.visibility === 'PRIVATE' && !offer.isAllowed ? (
                                        <Button className="w-full gap-2 bg-blue-600 hover:bg-blue-700" size="sm" onClick={async () => {
                                            if (confirm(`Request access to ${offer.title}?`)) {
                                                fetch('/api/offers/applications', {
                                                    method: 'POST',
                                                    headers: { 'Content-Type': 'application/json' },
                                                    body: JSON.stringify({
                                                        offerId: offer.id,
                                                        affiliateId: currentAffiliateId,
                                                        message: "Requesting access via Marketplace"
                                                    })
                                                }).then(async (res) => {
                                                    if (res.ok) {
                                                        alert("Request submitted successfully!");
                                                        window.location.reload();
                                                    } else {
                                                        const error = await res.json();
                                                        alert(error.error || "Failed to submit request.");
                                                    }
                                                });
                                            }
                                        }}>
                                            <LinkIcon className="h-3 w-3" /> Request Access
                                        </Button>
                                    ) : (
                                        <Button className="w-full gap-2" size="sm" onClick={async () => {
                                            const link = `${window.location.origin}/api/track?oid=${offer.id}&aid=${currentAffiliateId}`;
                                            navigator.clipboard.writeText(link);
                                            alert("Tracking link copied to clipboard!");
                                        }}>
                                            <LinkIcon className="h-3 w-3" /> Get Link
                                        </Button>
                                    )
                                ) : (
                                    <Button disabled className="w-full gap-2" size="sm">Inactive</Button>
                                )}
                                {offer.customLink && (
                                    <a href={offer.customLink} target="_blank" className="w-full">
                                        <Button variant="outline" className="w-full gap-2" size="sm">
                                            <ExternalLink className="h-3 w-3" /> Preview
                                        </Button>
                                    </a>
                                )}
                            </div>
                        </CardFooter>
                    </Card>
                ))}

                {filteredOffers.length === 0 && (
                    <div className="col-span-full py-12 text-center text-muted-foreground">
                        No offers found matching your criteria.
                    </div>
                )}
            </div>
        </div>
    );
}
