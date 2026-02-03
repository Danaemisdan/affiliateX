"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Save } from "lucide-react";

export default function AdvPostbackPage() {
    // This setting would be stored in the DB (SystemSettings or Advertiser model). 
    // Simplified for demo.
    const [url, setUrl] = useState("https://api.affiliatex.com/postback/global?adv_id={advertiser_id}");

    return (
        <div className="p-8 space-y-8 max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tight">Advertiser Global Postback</h2>

            <Card className="glass-card">
                <CardHeader>
                    <CardTitle>Global Configurations</CardTitle>
                    <CardDescription>Define the default postback URL structure for all advertisers.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Global URL Pattern</label>
                        <Input value={url} onChange={(e) => setUrl(e.target.value)} />
                        <p className="text-xs text-muted-foreground">This URL is where we expect *Advertisers* to send traffic back to us.</p>
                    </div>
                    <Button className="w-full">
                        <Save className="h-4 w-4 mr-2" /> Save Global Configuration
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
