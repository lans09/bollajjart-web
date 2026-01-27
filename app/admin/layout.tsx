"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();

    async function handleLogout() {
        // In a real app, call logout API to clear cookie
        // For now, just redirect to login and let middleware/cookie expiration handle it strictly?
        // We need to clear the cookie.
        await fetch("/api/auth/logout", { method: "POST" });
        router.push("/admin/login");
    }

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <header className="bg-white border-b border-charcoal/10 px-6 py-4 flex justify-between items-center">
                <div className="flex items-center gap-4">
                    <Link href="/admin/dashboard" className="font-serif text-xl font-bold">
                        Studio Admin
                    </Link>
                    <div className="flex gap-4 ml-4 text-sm font-medium border-l border-charcoal/10 pl-4 h-6 items-center">
                        <Link href="/admin/dashboard" className="hover:text-accent">Dashboard</Link>
                        <Link href="/admin/settings" className="hover:text-accent">Settings</Link>
                    </div>
                    <a href="/" target="_blank" className="text-sm text-charcoal/50 hover:text-charcoal ml-4">
                        View Site ↗
                    </a>
                </div>
                <div className="flex gap-4">
                    <Button variant="ghost" size="sm" onClick={handleLogout}>
                        Logout
                    </Button>
                </div>
            </header>
            <main className="flex-1 p-6 md:p-12">
                <div className="max-w-5xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
