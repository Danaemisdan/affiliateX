"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Save, Upload, Link as LinkIcon, Globe } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function NewOfferPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [affiliates, setAffiliates] = useState<{ id: string, name: string, email: string }[]>([]);

    // Form States
    const [visibility, setVisibility] = useState("PUBLIC");
    const [allowedIds, setAllowedIds] = useState<string[]>([]);
    const [blockedIds, setBlockedIds] = useState<string[]>([]);
    const [logoUrl, setLogoUrl] = useState("");

    // Fetch affiliates on mount
    useEffect(() => {
        fetch('/api/affiliates')
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) setAffiliates(data);
            });
    }, []);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files?.[0]) return;

        const file = e.target.files[0];
        const formData = new FormData();
        formData.append('file', file);

        setLoading(true);
        try {
            const res = await fetch('/api/upload', {
                method: 'POST',
                body: formData
            });
            const data = await res.json();
            if (data.url) {
                setLogoUrl(data.url);
            }
        } catch (err) {
            console.error("Upload error", err);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const form = e.target as HTMLFormElement;
        const formData = {
            name: (form.querySelector('input[placeholder="e.g. CryptoWealth Pro"]') as HTMLInputElement).value,
            description: (form.querySelector('input[placeholder="Short description for the marketplace"]') as HTMLInputElement).value,
            payout: (form.querySelector('input[type="number"]') as HTMLInputElement).value,
            category: (form.querySelector('input[placeholder="e.g. Finance"]') as HTMLInputElement).value,
            sku: (form.querySelector('input[placeholder="Product SKU"]') as HTMLInputElement).value,
            domain: (form.querySelector('input[placeholder="example.com"]') as HTMLInputElement).value,
            customLink: (form.querySelector('input[placeholder="https://provider.com/special-deal"]') as HTMLInputElement).value,
            // New Fields
            logo: logoUrl,
            visibility,
            allowedIds,
            blockedIds
        };

        try {
            const res = await fetch('/api/offers', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    commission: formData.payout, // Map payout to commission
                    url: `https://${formData.domain}/offer/${formData.sku}` // Construct URL if not explicit
                })
            });

            if (res.ok) {
                router.push("/admin/offers");
            } else {
                alert("Failed to create offer");
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const toggleId = (id: string, list: string[], setList: (ids: string[]) => void) => {
        if (list.includes(id)) {
            setList(list.filter(item => item !== id));
        } else {
            setList([...list, id]);
        }
    };

    return (
        <div className="p-8 max-w-3xl mx-auto space-y-8">
            <div className="flex items-center space-x-4">
                <Link href="/admin/offers">
                    <Button variant="ghost" size="icon"><ArrowLeft className="h-4 w-4" /></Button>
                </Link>
                <h2 className="text-3xl font-bold tracking-tight">Create New Offer</h2>
            </div>

            <form onSubmit={handleSubmit}>
                <Card className="glass-card">
                    <CardHeader>
                        <CardTitle>Offer Details</CardTitle>
                        <CardDescription>
                            Configure the offer settings, payout, and tracking details.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {/* Basic Info */}
                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Basic Information</h3>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Offer Title</label>
                                <Input placeholder="e.g. CryptoWealth Pro" required />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Description</label>
                                <Input placeholder="Short description for the marketplace" required />
                            </div>
                        </div>

                        {/* Visibility Settings - NEW */}
                        <div className="space-y-4 pt-4 border-t border-white/5">
                            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Visibility & Access</h3>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Offer Type</label>
                                <select
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    value={visibility}
                                    onChange={(e) => setVisibility(e.target.value)}
                                >
                                    <option value="PUBLIC">Public (Visible to All)</option>
                                    <option value="PRIVATE">Private (Invite Only)</option>
                                </select>
                            </div>

                            {/* Conditional Lists */}
                            {visibility === 'PRIVATE' && (
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-emerald-500">Allowed Affiliates</label>
                                    <div className="border rounded-md p-4 bg-zinc-900/50 max-h-40 overflow-y-auto space-y-2">
                                        {affiliates.map(aff => (
                                            <div key={aff.id} className="flex items-center space-x-2">
                                                <input
                                                    type="checkbox"
                                                    checked={allowedIds.includes(aff.id)}
                                                    onChange={() => toggleId(aff.id, allowedIds, setAllowedIds)}
                                                    className="rounded border-zinc-700 bg-zinc-800"
                                                />
                                                <span className="text-sm">{aff.name} ({aff.email})</span>
                                            </div>
                                        ))}
                                        {affiliates.length === 0 && <span className="text-xs text-muted-foreground">No affiliates found.</span>}
                                    </div>
                                    <p className="text-[10px] text-muted-foreground">Only selected affiliates can see and run this offer.</p>
                                </div>
                            )}

                            {visibility === 'PUBLIC' && (
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-red-500">Blocked Affiliates</label>
                                    <div className="border rounded-md p-4 bg-zinc-900/50 max-h-40 overflow-y-auto space-y-2">
                                        {affiliates.map(aff => (
                                            <div key={aff.id} className="flex items-center space-x-2">
                                                <input
                                                    type="checkbox"
                                                    checked={blockedIds.includes(aff.id)}
                                                    onChange={() => toggleId(aff.id, blockedIds, setBlockedIds)}
                                                    className="rounded border-zinc-700 bg-zinc-800"
                                                />
                                                <span className="text-sm">{aff.name} ({aff.email})</span>
                                            </div>
                                        ))}
                                        {affiliates.length === 0 && <span className="text-xs text-muted-foreground">No affiliates found.</span>}
                                    </div>
                                    <p className="text-[10px] text-muted-foreground">Selected affiliates will NOT see this offer.</p>
                                </div>
                            )}
                        </div>

                        {/* Tracking & Links */}
                        <div className="space-y-4 pt-4 border-t border-white/5">
                            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Tracking & Links</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Target Domain</label>
                                    <div className="relative">
                                        <Globe className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <Input className="pl-10" placeholder="example.com" />
                                    </div>
                                    <p className="text-[10px] text-muted-foreground">The main domain for the offer.</p>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">SKU / ID</label>
                                    <Input placeholder="Product SKU" required />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Custom Direct Link (Optional)</label>
                                <div className="relative">
                                    <LinkIcon className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                    <Input className="pl-10" placeholder="https://provider.com/special-deal" />
                                </div>
                                <p className="text-[10px] text-muted-foreground">If the provider supplies a specific landing page URL.</p>
                            </div>
                        </div>

                        {/* Financials */}
                        <div className="space-y-4 pt-4 border-t border-white/5">
                            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Financials & Categories</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Payout Amount ($)</label>
                                    <Input type="number" placeholder="100.00" required />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Category</label>
                                    <Input placeholder="e.g. Finance" required />
                                </div>
                            </div>
                        </div>

                    </CardContent>
                    <CardFooter className="flex justify-end sticky bottom-0 bg-background/80 backdrop-blur-md p-6 border-t border-white/5 z-10">
                        <Button type="submit" size="lg" disabled={loading} className="w-full sm:w-auto">
                            {loading ? <span className="flex items-center gap-2">Saving...</span> : <span className="flex items-center gap-2"><Save className="h-4 w-4" /> Create Offer</span>}
                        </Button>
                    </CardFooter>
                </Card>
            </form>
        </div>
    );
}
