"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
    LayoutDashboard,
    ShoppingBag,
    Users,
    Settings,
    LogOut,
    TrendingUp,
    Briefcase,
    Link as LinkIcon,
    ChevronDown,
    ChevronRight,
    CreditCard,
    FileText,
    Layers,
    Star
} from "lucide-react"
import { useState } from "react"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

export function AdminSidebar() {
    const pathname = usePathname()
    const [openMenus, setOpenMenus] = useState<string[]>(["Offers", "Smart Link", "Affiliates", "Advertisers"]);

    const toggleMenu = (label: string) => {
        setOpenMenus(prev =>
            prev.includes(label) ? prev.filter(l => l !== label) : [...prev, label]
        );
    }

    const sections = [
        {
            label: "Dashboard",
            icon: LayoutDashboard,
            href: "/admin",
            color: "text-sky-500",
        },
        {
            label: "Offers",
            icon: ShoppingBag,
            color: "text-violet-500",
            submenu: [
                { label: "Create", href: "/admin/offers/new" },
                { label: "Manage", href: "/admin/offers" },
                { label: "Creatives", href: "/admin/offers/creatives" }, // Placeholder
                { label: "Offer Categories", href: "/admin/offers/categories" }, // Placeholder
                { label: "Featured Offers", href: "/admin/offers/featured" }, // Placeholder
                { label: "Offer Application", href: "/admin/offers/applications" }, // Placeholder
            ]
        },
        {
            label: "Smart Link",
            icon: LinkIcon,
            color: "text-amber-500",
            submenu: [
                { label: "Create", href: "/admin/smart-links/new" },
                { label: "Manage", href: "/admin/smart-links" },
            ]
        },
        {
            label: "Affiliates",
            icon: Users,
            color: "text-pink-700",
            submenu: [
                { label: "Add", href: "/admin/affiliates/new" }, // Placeholder
                { label: "Manage", href: "/admin/affiliates" },
                { label: "Postback", href: "/admin/affiliates/postback-logs" }, // Placeholder
                { label: "Postback Tester", href: "/admin/tools/postback-tester" },
                { label: "Payment", href: "/admin/affiliates/payments" }, // Placeholder
            ]
        },
        {
            label: "Advertisers",
            icon: Briefcase,
            color: "text-orange-700",
            submenu: [
                { label: "Add", href: "/admin/advertisers/new" }, // Placeholder
                { label: "Manage", href: "/admin/advertisers" },
                { label: "Adv Global Postback", href: "/admin/advertisers/postback" }, // Placeholder
            ]
        },
        {
            label: "Employees",
            icon: Users,
            href: "/admin/employees",
            color: "text-blue-500",
        },
        {
            label: "Reports",
            icon: TrendingUp,
            href: "/admin/reports",
            color: "text-green-500",
        },
        {
            label: "Settings",
            icon: Settings,
            href: "/admin/settings",
        },
    ]

    return (
        <div className="space-y-4 py-4 flex flex-col h-full bg-zinc-900 border-r border-white/10 text-white overflow-y-auto">
            <div className="px-3 py-2 flex-1">
                <Link href="/admin" className="flex items-center pl-3 mb-10">
                    <div className="relative h-8 w-8 mr-4 text-primary">
                        <TrendingUp className="h-8 w-8" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold">AFFILIATEX</h1>
                        <p className="text-[10px] text-zinc-400 tracking-widest">NETWORK</p>
                    </div>
                </Link>

                <div className="space-y-1">
                    {sections.map((route) => {
                        if (route.submenu) {
                            const isOpen = openMenus.includes(route.label);
                            return (
                                <Collapsible key={route.label} open={isOpen} onOpenChange={() => toggleMenu(route.label)}>
                                    <CollapsibleTrigger className="w-full flex items-center justify-between p-3 text-sm font-medium text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg transition mb-1">
                                        <div className="flex items-center">
                                            <route.icon className={cn("h-5 w-5 mr-3", route.color)} />
                                            {route.label}
                                        </div>
                                        {isOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                                    </CollapsibleTrigger>
                                    <CollapsibleContent className="space-y-1 ml-9 border-l border-white/10 pl-2 mb-2">
                                        {route.submenu.map(sub => (
                                            <Link
                                                key={sub.href}
                                                href={sub.href}
                                                className={cn(
                                                    "block text-sm p-2 rounded-md transition hover:text-white",
                                                    pathname === sub.href ? "text-white bg-white/10 font-medium" : "text-zinc-500"
                                                )}
                                            >
                                                {sub.label}
                                            </Link>
                                        ))}
                                    </CollapsibleContent>
                                </Collapsible>
                            )
                        }

                        return (
                            <Link
                                key={route.href}
                                href={route.href}
                                className={cn(
                                    "text-sm group flex p-3 w-full justify-start font-medium cursor-pointer hover:text-white hover:bg-white/10 rounded-lg transition mb-1",
                                    pathname === route.href ? "text-white bg-white/10" : "text-zinc-400"
                                )}
                            >
                                <div className="flex items-center flex-1">
                                    <route.icon className={cn("h-5 w-5 mr-3", route.color)} />
                                    {route.label}
                                </div>
                            </Link>
                        )
                    })}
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
