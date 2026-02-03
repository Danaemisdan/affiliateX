"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Save, Link as LinkIcon } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function NewSmartLinkPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [offers, setOffers] = useState<{ id: string, title: string }[]>([]);
    const [selectedOffers, setSelectedOffers] = useState<string[]>([]);
    const [affiliates, setAffiliates] = useState<{ id: string, name: string }[]>([]);
    const [selectedAffiliate, setSelectedAffiliate] = useState("");

    useEffect(() => {
        // Fetch Offers
        fetch('/api/offers')
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) setOffers(data);
            });

        // Fetch Affiliates
        fetch('/api/affiliates')
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) setAffiliates(data);
            });
    }, []);

    const toggleOffer = (id: string) => {
        if (selectedOffers.includes(id)) {
            setSelectedOffers(selectedOffers.filter(i => i !== id));
        } else {
            setSelectedOffers([...selectedOffers, id]);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedAffiliate) {
            alert("Please select an affiliate");
            return;
        }
        setLoading(true);

        const form = e.target as HTMLFormElement;
        const name = (form.querySelector('input[name="name"]') as HTMLInputElement).value;

        try {
            const res = await fetch('/api/smart-links', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name,
                    affiliateId: selectedAffiliate,
                    offerIds: selectedOffers
                })
            });

            if (res.ok) {
                router.push("/admin/smart-links"); // Redirect to manage page (not created yet, will 404 but sidebar works)
            } else {
                alert("Failed to create Smart Link");
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8 max-w-3xl mx-auto space-y-8">
            <div className="flex items-center space-x-4">
                <Link href="/admin">
                    <Button variant="ghost" size="icon"><ArrowLeft className="h-4 w-4" /></Button>
                </Link>
                <h2 className="text-3xl font-bold tracking-tight">Create Smart Link</h2>
            </div>

            <form onSubmit={handleSubmit}>
                <Card className="glass-card">
                    <CardHeader>
                        <CardTitle>Smart Link Details</CardTitle>
                        <CardDescription>
                            A Smart Link automatically rotates between multiple offers based on performance.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Friendly Name</label>
                            <Input name="name" placeholder="e.g. Global Finance Rotator" required />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Assign to Affiliate</label>
                            <select
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                value={selectedAffiliate}
                                onChange={(e) => setSelectedAffiliate(e.target.value)}
                                required
                            >
                                <option value="">Select an Affiliate...</option>
                                {affiliates.map(aff => (
                                    <option key={aff.id} value={aff.id}>{aff.name}</option>
                                ))}
                            </select>
                            <p className="text-[10px] text-muted-foreground">Smart links are specific to an affiliate for tracking.</p>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Select Offers to Rotate</label>
                            <div className="border rounded-md p-4 bg-zinc-900/50 max-h-60 overflow-y-auto space-y-2">
                                {offers.map(offer => (
                                    <div key={offer.id} className="flex items-center space-x-2">
                                        <input
                                            type="checkbox"
                                            checked={selectedOffers.includes(offer.id)}
                                            onChange={() => toggleOffer(offer.id)}
                                            className="rounded border-zinc-700 bg-zinc-800"
                                        />
                                        <div className="flex flex-col">
                                            <span className="text-sm font-medium">{offer.title}</span>
                                            <span className="text-xs text-muted-foreground">{offer.id}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </CardContent>
                    <CardFooter className="flex justify-end p-6 border-t border-white/5">
                        <Button type="submit" size="lg" disabled={loading}>
                            {loading ? "Creating..." : <span className="flex items-center gap-2"><Save className="h-4 w-4" /> Create Smart Link</span>}
                        </Button>
                    </CardFooter>
                </Card>
            </form>
        </div>
    );
}
