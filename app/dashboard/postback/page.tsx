"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useState, useEffect } from "react";
import { Save, CheckCircle } from "lucide-react";

export default function PostbackConfigPage() {
    const [url, setUrl] = useState("");
    const [loading, setLoading] = useState(false);
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        // Fetch current config
        fetch('/api/affiliates/postback')
            .then(res => res.json())
            .then(data => {
                if (data.url) setUrl(data.url);
            });
    }, []);

    const handleSave = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/affiliates/postback', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url })
            });
            if (res.ok) {
                setSaved(true);
                setTimeout(() => setSaved(false), 3000);
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8 max-w-2xl mx-auto space-y-8">
            <h2 className="text-3xl font-bold tracking-tight">Postback Configuration</h2>

            <Card className="glass-card">
                <CardHeader>
                    <CardTitle>Global Postback URL</CardTitle>
                    <CardDescription>
                        We will fire a request to this URL whenever you get a conversion.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Callback URL</label>
                        <Input
                            placeholder="https://your-tracker.com/callback?clickid={click_id}&payout={amount}"
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                        />
                        <p className="text-xs text-muted-foreground">
                            Available macros: <code>{`{click_id}`}</code>, <code>{`{amount}`}</code>, <code>{`{offer_id}`}</code>
                        </p>
                    </div>
                </CardContent>
                <CardFooter>
                    <Button onClick={handleSave} disabled={loading} className="w-full sm:w-auto">
                        {loading ? "Saving..." : (saved ? <span className="flex items-center gap-2"><CheckCircle className="h-4 w-4" /> Saved</span> : "Save Configuration")}
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}
