"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Upload, X, Copy, Image as ImageIcon } from "lucide-react";
import { useState } from "react";

export default function CreativesPage() {
    const [uploads, setUploads] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files?.[0]) return;
        setLoading(true);
        const file = e.target.files[0];
        const formData = new FormData();
        formData.append('file', file);

        try {
            const res = await fetch('/api/upload', {
                method: 'POST',
                body: formData
            });
            const data = await res.json();
            if (data.url) {
                setUploads(prev => [data.url, ...prev]);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8 space-y-8">
            <h2 className="text-3xl font-bold tracking-tight">Creatives Manager</h2>

            <Card className="glass-card">
                <CardHeader>
                    <CardTitle>Upload Assets</CardTitle>
                    <CardDescription>Upload banners, email templates, and other creatives for affiliates.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center gap-4 border-2 border-dashed border-zinc-800 rounded-lg p-8 justify-center hover:bg-zinc-900/50 transition cursor-pointer relative">
                        <Input
                            type="file"
                            className="absolute inset-0 opacity-0 cursor-pointer"
                            onChange={handleUpload}
                            accept="image/*"
                            disabled={loading}
                        />
                        <Upload className="h-8 w-8 text-zinc-500" />
                        <div className="text-center">
                            <p className="text-sm font-medium">{loading ? "Uploading..." : "Click to Upload or Drag & Drop"}</p>
                            <p className="text-xs text-muted-foreground">PNG, JPG, GIF up to 5MB</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                        {uploads.map((url, i) => (
                            <div key={i} className="group relative aspect-video bg-zinc-900 rounded-md overflow-hidden border border-zinc-800">
                                <img src={url} alt="Creative" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-2">
                                    <Button size="icon" variant="secondary" onClick={() => navigator.clipboard.writeText(url)}>
                                        <Copy className="h-4 w-4" />
                                    </Button>
                                    <Button size="icon" variant="destructive" onClick={() => setUploads(prev => prev.filter(u => u !== url))}>
                                        <X className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        ))}
                        {uploads.length === 0 && (
                            <div className="col-span-full text-center py-12 text-muted-foreground">
                                <ImageIcon className="h-12 w-12 mx-auto mb-3 opacity-20" />
                                No creatives uploaded yet.
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
