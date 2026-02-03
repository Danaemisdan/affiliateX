"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Trash, Plus } from "lucide-react";
import { useState, useEffect } from "react";

export default function CategoriesPage() {
    const [categories, setCategories] = useState<{ id: string, name: string }[]>([]);
    const [newName, setNewName] = useState("");
    const [loading, setLoading] = useState(false);

    const fetchCategories = () => {
        fetch('/api/offers/categories')
            .then(res => res.json())
            .then(data => { if (Array.isArray(data)) setCategories(data) });
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleAdd = async () => {
        if (!newName.trim()) return;
        setLoading(true);
        try {
            await fetch('/api/offers/categories', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: newName })
            });
            setNewName("");
            fetchCategories();
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Delete this category?")) return;
        try {
            await fetch(`/api/offers/categories?id=${id}`, { method: 'DELETE' });
            fetchCategories();
        } catch (e) {
            console.error(e);
        }
    };

    return (
        <div className="p-8 space-y-8 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tight">Offer Categories</h2>

            <div className="grid md:grid-cols-2 gap-8">
                <Card className="glass-card h-fit">
                    <CardHeader>
                        <CardTitle>Add New Category</CardTitle>
                        <CardDescription>Create categories to organize offers in the marketplace.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex gap-2">
                            <Input
                                placeholder="e.g. Nutra, Crypto, Dating"
                                value={newName}
                                onChange={(e) => setNewName(e.target.value)}
                            />
                            <Button onClick={handleAdd} disabled={loading}>
                                <Plus className="h-4 w-4" />
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                <Card className="glass-card">
                    <CardHeader>
                        <CardTitle>Existing Categories</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        {categories.map(cat => (
                            <div key={cat.id} className="flex items-center justify-between p-3 bg-zinc-900/50 rounded-md border border-white/5">
                                <span className="font-medium">{cat.name}</span>
                                <Button variant="ghost" size="icon" className="text-red-400 hover:text-red-300 hover:bg-red-900/20" onClick={() => handleDelete(cat.id)}>
                                    <Trash className="h-4 w-4" />
                                </Button>
                            </div>
                        ))}
                        {categories.length === 0 && <p className="text-muted-foreground text-sm">No categories found.</p>}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
