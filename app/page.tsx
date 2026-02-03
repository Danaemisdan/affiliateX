import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import prisma from "@/lib/prisma";
import { ArrowRight, CheckCircle2, TrendingUp, DollarSign } from "lucide-react";

export const dynamic = 'force-dynamic';

export default async function Home() {
  const offers = await prisma.offer.findMany({
    where: { status: 'ACTIVE' },
    orderBy: { createdAt: 'desc' },
    take: 8,
    include: {
      _count: { select: { clicks: true, conversions: true } }
    }
  });

  // Map to UI model
  const mappedOffers = offers.map(o => ({
    id: o.id,
    title: o.name,
    description: o.description,
    payout: o.commission,
    category: o.category,
    conversionRate: o._count.clicks > 0 ? (o._count.conversions / o._count.clicks) * 100 : 0
  }));

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-md">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl text-primary tracking-tighter">
            <TrendingUp className="h-6 w-6" />
            AffiliateX
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link href="#offers" className="text-muted-foreground hover:text-foreground transition-colors">
              Offers
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              Advertisers
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              About
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" size="sm">
                Sign In
              </Button>
            </Link>
            <Link href="/register">
              <Button size="sm" className="font-semibold">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-24 md:py-32 lg:py-40">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-background to-background opacity-50 -z-10" />
          <div className="container flex flex-col items-center text-center space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
              #1 Premium Affiliate Network
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50">
              Scale Your <span className="text-primary">Wealth</span> <br />
              With Precision.
            </h1>
            <p className="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8">
              Connect with top-tier advertisers and promote high-converting offers.
              Real-time analytics, instant payouts, and zero friction.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/register">
                <Button size="lg" className="h-12 px-8 text-base shadow-lg shadow-primary/20">
                  Start Earning Now <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="#offers">
                <Button variant="outline" size="lg" className="h-12 px-8 text-base backdrop-blur-sm">
                  Explore Marketplace
                </Button>
              </Link>
            </div>

            {/* Social Proofish Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 md:pt-20 w-full max-w-4xl opacity-80">
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold text-white">$50M+</span>
                <span className="text-sm text-muted-foreground">Paid Out</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold text-white">1200+</span>
                <span className="text-sm text-muted-foreground">Active Offers</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold text-white">50k+</span>
                <span className="text-sm text-muted-foreground">Affiliates</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold text-white">24/7</span>
                <span className="text-sm text-muted-foreground">Support</span>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Offers Section */}
        <section id="offers" className="py-20 bg-zinc-900/30 border-t border-white/5">
          <div className="container space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Top Performing Offers</h2>
              <p className="text-muted-foreground max-w-[700px] mx-auto">
                Hand-picked high-conversion offers ready for you to promote.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {mappedOffers.map((offer) => (
                <Card key={offer.id} className="border-white/10 bg-zinc-900/40 hover:bg-zinc-900/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold px-2 py-1 rounded bg-primary/10 text-primary uppercase tracking-wider">{offer.category}</span>
                      {offer.conversionRate > 5 && (
                        <span className="text-xs font-medium text-emerald-400 flex items-center gap-1"><TrendingUp className="h-3 w-3" /> Hot</span>
                      )}
                    </div>
                    <CardTitle className="text-xl">{offer.title}</CardTitle>
                    <CardDescription className="line-clamp-2">{offer.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-bold text-white">${offer.payout}</span>
                      <span className="text-sm text-muted-foreground">/ conversion</span>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Link href={`/login`} className="w-full">
                      <Button className="w-full" variant="secondary">Promote This</Button>
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>

            <div className="flex justify-center pt-8">
              <Link href="/login">
                <Button variant="outline" size="lg">View All 1,200+ Offers</Button>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container">
            <div className="relative rounded-3xl overflow-hidden bg-primary/10 border border-primary/20 p-8 md:p-16 text-center">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent animate-pulse" />
              <h2 className="text-3xl md:text-5xl font-bold mb-6 relative z-10">Ready to Monitize Your Traffic?</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 relative z-10">
                Join thousands of affiliates earning 6-figures with our premium offers and real-time tracking.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                <Link href="/register?role=affiliate">
                  <Button size="lg" className="h-14 px-10 text-lg">Become an Affiliate</Button>
                </Link>
                <Link href="/register?role=advertiser">
                  <Button size="lg" variant="outline" className="h-14 px-10 text-lg bg-background/50">I'm an Advertiser</Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-12 bg-black/20">
        <div className="container flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 font-bold text-xl text-primary/80">
            <TrendingUp className="h-5 w-5" />
            AffiliateX
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 AffiliateX Inc. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-white">Privacy</Link>
            <Link href="#" className="hover:text-white">Terms</Link>
            <Link href="#" className="hover:text-white">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
