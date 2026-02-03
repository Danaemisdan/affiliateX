import Link from "next/link";
import { TrendingUp, LogOut, LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";

export default function EmployeeLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen flex-col">
            {/* Simple Top Nav for Employees */}
            <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-zinc-950/80 backdrop-blur-md">
                <div className="container flex h-16 items-center justify-between">
                    <div className="flex items-center gap-2 font-bold text-xl text-primary">
                        <TrendingUp className="h-6 w-6" />
                        AffiliateX <span className="text-muted-foreground text-sm font-normal ml-2">/ Employee</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link href="/employee" className="text-sm font-medium hover:text-white transition-colors flex items-center gap-2">
                            <LayoutDashboard className="h-4 w-4" /> Dashboard
                        </Link>
                        <Link href="/login" className="text-sm font-medium text-red-400 hover:text-red-300 transition-colors flex items-center gap-2">
                            <LogOut className="h-4 w-4" /> Logout
                        </Link>
                    </div>
                </div>
            </header>
            <main className="flex-1 bg-background">{children}</main>
        </div>
    );
}
