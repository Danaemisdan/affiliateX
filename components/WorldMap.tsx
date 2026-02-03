"use client"

import { useMemo } from "react";
// Using a simplified SVG map representation for demo
// In production, we'd use react-simple-maps or leaflet

const Tooltip = ({ x, y, content }: { x: number, y: number, content: string }) => {
    if (!content) return null;
    return (
        <div style={{ top: y, left: x }} className="absolute z-50 bg-black text-white text-xs px-2 py-1 rounded pointer-events-none transform -translate-x-1/2 -translate-y-full mb-2">
            {content}
        </div>
    );
};

export function WorldMap({ data }: { data: { country: string, value: number }[] }) {
    // This is a placeholder for a real map visual. 
    // Since we can't easily npm install large map libs without risk, we use a stylish CSS grid abstraction 
    // or a "Dot Map" which looks very premium/tech.

    // We will simulate a "Digital Dot Map"

    const dots = useMemo(() => {
        const arr = [];
        for (let i = 0; i < 100; i++) {
            arr.push({
                x: Math.random() * 100,
                y: Math.random() * 60 + 20, // Constrain to roughly map shape
                active: Math.random() > 0.8
            });
        }
        return arr;
    }, []);

    const activeCountries = data.map(d => d.country);

    return (
        <div className="relative w-full h-[300px] bg-zinc-900/50 rounded-lg overflow-hidden border border-white/5 flex items-center justify-center">
            {/* Background World Map Image / SVG placeholder */}
            <div className="absolute inset-0 opacity-20" style={{
                backgroundImage: 'url("https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg")',
                backgroundSize: 'contain',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
                filter: 'invert(1)'
            }}></div>

            {/* Overlay Data Points - Simulated */}
            <div className="relative z-10 w-full h-full">
                {activeCountries.length > 0 ? (
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                        <p className="text-emerald-400 font-bold text-lg animate-pulse">Live Traffic Detected</p>
                        <div className="flex gap-2 justify-center mt-2 flex-wrap">
                            {data.map(d => (
                                <span key={d.country} className="bg-emerald-500/20 text-emerald-300 px-2 py-1 text-xs rounded border border-emerald-500/30">
                                    {d.country}: {d.value}
                                </span>
                            ))}
                        </div>
                    </div>
                ) : (
                    <p className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-muted-foreground text-sm">Waiting for traffic data...</p>
                )}
            </div>
        </div>
    );
}
