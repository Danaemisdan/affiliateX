import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import prisma from "@/lib/prisma";
import { Plus, Search, MoreVertical, FileText } from "lucide-react";
import Link from "next/link";

export const dynamic = 'force-dynamic';

export default async function OffersPage() {
    const offers = await prisma.offer.findMany({
        orderBy: { createdAt: 'desc' },
    });

    // Remap for compatibility if needed or adjust UI to match schema
    // Schema has 'name', mocks had 'title'. Adjusting below.

    return (
        <div className="p-8 space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Offers</h2>
                    <p className="text-muted-foreground">Manage your affiliate offers and campaigns.</p>
                </div>
                <Button className="font-bold" asChild>
                    <Link href="/admin/offers/new">
                        <Plus className="mr-2 h-4 w-4" /> Create Offer
                    </Link>
                </Button>
            </div>

            <Card className="glass-card">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle>All Offers</CardTitle>
                            <CardDescription>
                                A list of all offers available in the marketplace.
                            </CardDescription>
                        </div>
                        <div className="flex w-full max-w-sm items-center space-x-2">
                            <Input placeholder="Search offers..." className="w-[300px]" />
                            <Button size="icon" variant="ghost"><Search className="h-4 w-4" /></Button>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {offers.map((offer) => (
                            <div key={offer.id} className="grid grid-cols-12 items-center gap-4 p-4 rounded-lg bg-zinc-900/30 border border-white/5 hover:bg-zinc-900/50 transition-colors">
                                <div className="col-span-4 flex items-center space-x-4">
                                    <div className="h-12 w-12 rounded-lg bg-zinc-800 flex items-center justify-center border border-white/10">
                                        {/* Placeholder for Logo */}
                                        <span className="text-xs font-bold text-muted-foreground">{offer.sku.substring(0, 3)}</span>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-white">{offer.name}</h4>
                                        <p className="text-xs text-muted-foreground line-clamp-1">{offer.description}</p>
                                    </div>
                                </div>
                                <div className="col-span-2 text-sm text-muted-foreground">
                                    Sku: <span className="font-mono text-zinc-300">{offer.sku}</span>
                                </div>
                                <div className="col-span-2 text-sm">
                                    <span className="inline-flex items-center rounded-full border border-zinc-800 bg-zinc-900 px-2.5 py-0.5 text-xs font-semibold text-white transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
                                        {offer.category}
                                    </span>
                                </div>
                                <div className="col-span-2 text-sm font-medium text-emerald-500">
                                    ${offer.commission} <span className="text-muted-foreground font-normal">/ sale</span>
                                </div>
                                <div className="col-span-2 flex justify-end">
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
