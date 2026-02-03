"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, SlidersHorizontal, ArrowUpDown } from "lucide-react"

interface FilterBarProps {
    categories: string[];
    onSearch: (term: string) => void;
    onCategorySelect: (category: string | null) => void;
    selectedCategory: string | null;
}

export function FilterBar({ categories, onSearch, onCategorySelect, selectedCategory }: FilterBarProps) {
    return (
        <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Search offers by name, SKU, or domain..."
                    className="pl-10 h-10"
                    onChange={(e) => onSearch(e.target.value)}
                />
            </div>

            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
                <Button
                    variant={selectedCategory === null ? "default" : "outline"}
                    size="sm"
                    className="h-10"
                    onClick={() => onCategorySelect(null)}
                >
                    All
                </Button>
                {categories.map((cat) => (
                    <Button
                        key={cat}
                        variant={selectedCategory === cat ? "default" : "outline"}
                        size="sm"
                        className="h-10 whitespace-nowrap"
                        onClick={() => onCategorySelect(cat)}
                    >
                        {cat}
                    </Button>
                ))}
            </div>

            <div className="flex gap-2">
                <Button variant="outline" size="icon" className="h-10 w-10 shrink-0">
                    <SlidersHorizontal className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="h-10 w-10 shrink-0">
                    <ArrowUpDown className="h-4 w-4" />
                </Button>
            </div>
        </div>
    )
}
