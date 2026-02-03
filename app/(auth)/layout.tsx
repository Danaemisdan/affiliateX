export default function AuthLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex min-h-screen items-center justify-center relative overflow-hidden bg-zinc-950">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background opacity-50 z-0" />
            <div className="relative z-10 w-full max-w-md p-4">
                {children}
            </div>
        </div>
    )
}
