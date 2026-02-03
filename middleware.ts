
import NextAuth from "next-auth"
import { authConfig } from "./auth.config"
import { NextResponse } from "next/server"

const { auth } = NextAuth(authConfig)

export default auth((req) => {
    const isLoggedIn = !!req.auth
    const { pathname } = req.nextUrl
    const role = req.auth?.user?.role as string | undefined

    // 1. Redirect unauthenticated users to login
    const protectedRoutes = ["/dashboard", "/admin", "/advertiser"]
    const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route))

    if (isProtectedRoute && !isLoggedIn) {
        return NextResponse.redirect(new URL("/login", req.url))
    }

    // 2. Role-Based Access Control (RBAC)
    if (isLoggedIn) {
        // Prevent Affiliates from accessing Admin/Advertiser
        if (pathname.startsWith("/admin") && role !== "ADMIN" && role !== "EMPLOYEE") {
            return NextResponse.redirect(new URL("/dashboard", req.url))
        }

        if (pathname.startsWith("/advertiser") && role !== "ADVERTISER") {
            return NextResponse.redirect(new URL("/dashboard", req.url))
        }

        // Prevent Admins/Advertisers from seeing Affiliate Dashboard (Optional, but cleaner)
        if (pathname.startsWith("/dashboard") && role !== "AFFILIATE") {
            if (role === "ADMIN") return NextResponse.redirect(new URL("/admin", req.url))
            if (role === "ADVERTISER") return NextResponse.redirect(new URL("/advertiser", req.url))
        }
    }

    return NextResponse.next()
})

// Matcher: Don't run middleware on static files, images, favicon
export const config = {
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
