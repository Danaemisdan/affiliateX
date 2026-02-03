import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import prisma from "@/lib/prisma";
import { Briefcase, ExternalLink, Mail, Phone, Globe } from "lucide-react";
import Link from "next/link";

export const dynamic = 'force-dynamic';

export default async function AdvertisersPage() {
    const advertisers = await prisma.advertiser.findMany({
        include: {
            user: true,
            offers: true
        }
    });

    return (
        <div className="p-8 space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Advertisers</h2>
                    <p className="text-muted-foreground mt-2">Manage your advertising partners and their performance.</p>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {advertisers.map((advertiser) => (
                    <Card key={advertiser.id} className="glass-card hover:bg-zinc-900/40 transition-colors">
                        <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                            <div className="space-y-1">
                                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                                    <Briefcase className="h-5 w-5 text-primary" />
                                    {advertiser.company}
                                </CardTitle>
                                <CardDescription className="text-xs">Joined {new Date(advertiser.createdAt).toLocaleDateString()}</CardDescription>
                            </div>
                            <div className={`px-2 py-1 rounded-full text-xs font-medium ${true ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
                                Active
                            </div>
                        </CardHeader>
                        <CardContent className="mt-4 space-y-4">
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <p className="text-muted-foreground text-xs uppercase tracking-wider">Spent</p>
                                    <p className="font-bold text-lg">${advertiser.totalSpent.toLocaleString()}</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground text-xs uppercase tracking-wider">Conversions</p>
                                    <p className="font-bold text-lg">{advertiser.totalConversions}</p>
                                </div>
                            </div>

                            <div className="space-y-2 pt-2 border-t border-white/5">
                                <div className="flex items-center text-sm text-muted-foreground">
                                    <Mail className="h-4 w-4 mr-2" />
                                    {advertiser.user.email}
                                </div>
                                {advertiser.website && (
                                    <div className="flex items-center text-sm text-muted-foreground hover:text-primary transition-colors">
                                        <Globe className="h-4 w-4 mr-2" />
                                        <a href={advertiser.website} target="_blank" rel="noopener noreferrer" className="flex items-center">
                                            Visit Website <ExternalLink className="h-3 w-3 ml-1" />
                                        </a>
                                    </div>
                                )}
                                {advertiser.phone && (
                                    <div className="flex items-center text-sm text-muted-foreground">
                                        <Phone className="h-4 w-4 mr-2" />
                                        {advertiser.phone}
                                    </div>
                                )}
                            </div>

                            <div className="pt-2">
                                <p className="text-sm text-muted-foreground">
                                    <span className="font-medium text-white">{advertiser.offers.length}</span> Active Campaigns
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                ))}

                {advertisers.length === 0 && (
                    <div className="col-span-full py-12 text-center text-muted-foreground">
                        No advertisers found.
                    </div>
                )}
            </div>
        </div>
    );
}
