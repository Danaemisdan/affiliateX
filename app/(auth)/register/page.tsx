"use client"

import { useState, Suspense } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, User, ShoppingBag } from "lucide-react"
import { cn } from "@/lib/utils"

function RegisterForm() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const [role, setRole] = useState<'affiliate' | 'advertiser'>(
        (searchParams.get('role') as 'affiliate' | 'advertiser') || 'affiliate'
    )
    const [loading, setLoading] = useState(false)

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        const form = e.target as HTMLFormElement
        const name = (form.elements.namedItem("name") as HTMLInputElement).value
        const email = (form.elements.namedItem("email") as HTMLInputElement).value
        const password = (form.elements.namedItem("password") as HTMLInputElement).value
        const companyName = role === 'advertiser' ? (form.elements.namedItem("companyName") as HTMLInputElement).value : undefined

        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password, role, companyName })
            })

            if (!res.ok) throw new Error("Registration failed")

            // Auto-login or redirect to login
            router.push('/login')
        } catch (error) {
            console.error(error)
            alert("Registration failed")
        } finally {
            setLoading(false)
        }
    }

    return (
        <Card className="border-white/10 shadow-2xl shadow-primary/5">
            <CardHeader className="space-y-1 text-center">
                <div className="flex justify-center mb-2">
                    <div className="p-2 rounded-full bg-primary/10 text-primary">
                        <TrendingUp className="h-6 w-6" />
                    </div>
                </div>
                <CardTitle className="text-2xl font-bold">Create an account</CardTitle>
                <CardDescription>
                    Choose your role to get started
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-2 gap-2 mb-6 p-1 bg-muted/50 rounded-lg">
                    <button
                        onClick={() => setRole('affiliate')}
                        className={cn(
                            "flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-md transition-all duration-200",
                            role === 'affiliate'
                                ? "bg-primary text-primary-foreground shadow-sm"
                                : "text-muted-foreground hover:text-foreground"
                        )}
                    >
                        <User className="h-4 w-4" /> Affiliate
                    </button>
                    <button
                        onClick={() => setRole('advertiser')}
                        className={cn(
                            "flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-md transition-all duration-200",
                            role === 'advertiser'
                                ? "bg-primary text-primary-foreground shadow-sm"
                                : "text-muted-foreground hover:text-foreground"
                        )}
                    >
                        <ShoppingBag className="h-4 w-4" /> Advertiser
                    </button>
                </div>

                <form onSubmit={handleRegister} className="space-y-4">
                    <Input name="name" placeholder="Full Name" required />
                    <Input name="email" placeholder="Email" type="email" required />
                    <Input name="password" placeholder="Password" type="password" required />
                    {role === 'advertiser' && (
                        <Input name="companyName" placeholder="Company Name" required />
                    )}
                    <Button className="w-full font-bold" type="submit" disabled={loading}>
                        {loading ? "Creating Account..." : `Join as ${role === 'affiliate' ? 'Affiliate' : 'Advertiser'}`}
                    </Button>
                </form>
            </CardContent>
            <CardFooter className="text-center text-sm text-muted-foreground justify-center">
                Already have an account?{" "}
                <Link href="/login" className="text-primary hover:underline font-medium ml-1">
                    Sign in
                </Link>
            </CardFooter>
        </Card>
    )
}

export default function RegisterPage() {
    return (
        <Suspense fallback={<div className="text-white text-center">Loading...</div>}>
            <RegisterForm />
        </Suspense>
    )
}
