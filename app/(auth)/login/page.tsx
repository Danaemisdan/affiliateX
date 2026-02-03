"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { signIn } from "next-auth/react" // Import from next-auth/react
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Lock, Mail, AlertCircle } from "lucide-react"

export default function LoginPage() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError("")

        const form = e.target as HTMLFormElement
        const email = (form.elements.namedItem("email") as HTMLInputElement).value
        const password = (form.elements.namedItem("password") as HTMLInputElement).value

        try {
            const result = await signIn("credentials", {
                email,
                password,
                redirect: false,
            })

            if (result?.error) {
                setError("Invalid email or password")
            } else {
                // Successful login - router.refresh() updates server components
                router.refresh()
                // Redirect based on role logic happens in middleware, 
                // but for client-side smoothness we can default to dashboard
                // or specific logic if needed. 
                // The middleware will kick in on the next navigation.

                // Let's rely on middleware's redirection logic by navigating to root
                // or checking the session. For simplicity:
                router.push("/dashboard")
            }
        } catch (error) {
            setError("Something went wrong")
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
                <CardTitle className="text-2xl font-bold">Welcome back</CardTitle>
                <CardDescription>
                    Enter your metrics dashboard
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleLogin} className="space-y-4">
                    {error && (
                        <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-3 rounded-md text-sm flex items-center gap-2">
                            <AlertCircle className="h-4 w-4" />
                            {error}
                        </div>
                    )}
                    <div className="space-y-2">
                        <div className="relative">
                            <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input name="email" placeholder="name@example.com" type="email" required className="pl-10" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <div className="relative">
                            <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input name="password" placeholder="••••••••" type="password" required className="pl-10" />
                        </div>
                    </div>
                    <Button className="w-full font-bold" type="submit" disabled={loading}>
                        {loading ? "Signing in..." : "Sign In"}
                    </Button>
                </form>
            </CardContent>
            <CardFooter className="flex flex-col gap-2 text-center text-sm text-muted-foreground">
                <p>
                    Don&apos;t have an account?{" "}
                    <Link href="/register" className="text-primary hover:underline font-medium">
                        Sign up
                    </Link>
                </p>
                <div className="flex flex-col gap-1 justify-center text-xs opacity-50 mt-4">
                    <div className="flex justify-between gap-4">
                        <span>Admin: admin@affiliatex.com</span>
                        <span>Pass: admin123</span>
                    </div>
                    <div className="flex justify-between gap-4">
                        <span>Affiliate: affiliate@gmail.com</span>
                        <span>Pass: affiliate123</span>
                    </div>
                </div>
            </CardFooter>
        </Card>
    )
}
