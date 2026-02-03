"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
    LayoutDashboard,
    ShoppingBag,
    DollarSign,
    LogOut,
    TrendingUp,
    Link as LinkIcon,
    Settings
} from "lucide-react"

export function AffiliateSidebar() {
    const pathname = usePathname()

    const routes = [
        {
            label: "Overview",
            icon: LayoutDashboard,
            href: "/dashboard",
            color: "text-sky-500",
        },
        {
            label: "Marketplace",
            icon: ShoppingBag,
            href: "/dashboard/marketplace",
            color: "text-violet-500",
        },
        {
            label: "My Offers",
            icon: LinkIcon,
            href: "/dashboard/my-offers",
            color: "text-pink-700",
        },
        {
            label: "Smart Links",
            icon: LinkIcon,
            href: "/dashboard/smart-links",
            color: "text-amber-500",
        },
        {
            label: "Applications",
            icon: Settings, // Using Settings icon as placeholder or Clipboard if available
            href: "/dashboard/applications",
            color: "text-blue-500",
        },
        {
            label: "Payouts",
            icon: DollarSign,
            href: "/dashboard/payouts",
            color: "text-emerald-500",
        },
        {
            label: "Postback",
            icon: Settings,
            href: "/dashboard/postback",
            color: "text-gray-400",
        },
    ]

    return (
        <div className="space-y-4 py-4 flex flex-col h-full bg-zinc-950 border-r border-white/10 text-white">
            <div className="px-3 py-2 flex-1">
                <Link href="/dashboard" className="flex items-center pl-3 mb-14">
                    <div className="relative h-8 w-8 mr-4 text-primary">
                        <TrendingUp className="h-8 w-8" />
                    </div>
                    <h1 className="text-2xl font-bold">
                        AffiliateX
                    </h1>
                </Link>
                <div className="space-y-1">
                    {routes.map((route) => (
                        <Link
                            key={route.href}
                            href={route.href}
                            className={cn(
                                "text-sm group flex p-3 w-full justify-start font-medium cursor-pointer hover:text-white hover:bg-white/10 rounded-lg transition",
                                pathname === route.href ? "text-white bg-white/10" : "text-zinc-400"
                            )}
                        >
                            <div className="flex items-center flex-1">
                                <route.icon className={cn("h-5 w-5 mr-3", route.color)} />
                                {route.label}
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
            <div className="px-3 py-2">
                <Link
                    href="/login"
                    className="text-sm group flex p-3 w-full justify-start font-medium cursor-pointer hover:text-white hover:bg-red-500/10 text-zinc-400 rounded-lg transition"
                >
                    <div className="flex items-center flex-1">
                        <LogOut className="h-5 w-5 mr-3 text-red-500" />
                        Logout
                    </div>
                </Link>
            </div>
        </div>
    )
}
