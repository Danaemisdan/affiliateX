"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { ArrowLeft, RefreshCw, CheckCircle, XCircle } from "lucide-react";
import Link from "next/link";

export default function PostbackTesterPage() {
    const [clickId, setClickId] = useState("");
    const [amount, setAmount] = useState("");
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<{ success?: boolean, message?: string, error?: string } | null>(null);

    const handleTest = async () => {
        setLoading(true);
        setResult(null);
        try {
            const params = new URLSearchParams();
            if (clickId) params.append('click_id', clickId);
            if (amount) params.append('amount', amount);
            params.append('status', 'APPROVED');

            const res = await fetch(`/api/postback?${params.toString()}`);
            const data = await res.json();

            if (res.ok) {
                if (data.success) {
                    setResult({ success: true, message: `Conversion recorded! ID: ${data.id}` });
                } else if (data.message) {
                    setResult({ success: true, message: data.message }); // "Conversion already recorded"
                } else {
                    setResult({ success: false, error: "Unknown response" });
                }
            } else {
                setResult({ success: false, error: data.error || "Request failed" });
            }
        } catch (err) {
            setResult({ success: false, error: "Network error" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8 max-w-2xl mx-auto space-y-8">
            <div className="flex items-center space-x-4">
                <Link href="/admin/dashboard">
                    <Button variant="ghost" size="icon"><ArrowLeft className="h-4 w-4" /></Button>
                </Link>
                <h2 className="text-3xl font-bold tracking-tight">Postback Tester</h2>
            </div>

            <Card className="glass-card">
                <CardHeader>
                    <CardTitle>Verify Postback Integration</CardTitle>
                    <CardDescription>
                        Simulate a conversion ping from an advertiser server.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Click ID (Required)</label>
                        <Input
                            placeholder="Enter a valid Click ID (from database)"
                            value={clickId}
                            onChange={(e) => setClickId(e.target.value)}
                        />
                        <p className="text-xs text-muted-foreground">You can get a Click ID by clicking a tracking link first.</p>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Payout Amount (Optional)</label>
                        <Input
                            type="number"
                            placeholder="e.g. 25.00"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                        />
                    </div>

                    {result && (
                        <div className={`p-4 rounded-md flex items-center gap-3 ${result.success ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                            {result.success ? <CheckCircle className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
                            <span>{result.message || result.error}</span>
                        </div>
                    )}

                </CardContent>
                <CardFooter>
                    <Button onClick={handleTest} disabled={loading || !clickId} className="w-full">
                        {loading ? <RefreshCw className="h-4 w-4 animate-spin mr-2" /> : "Fire Postback"}
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}
