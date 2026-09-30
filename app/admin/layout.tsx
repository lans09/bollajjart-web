"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    async function handleLogout() {
        await fetch("/api/auth/logout", { method: "POST" });
        window.location.href = "/admin/login";
    }

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
            {/* Header Navbar */}
            <header className="bg-white border-b border-neutral-200 px-4 sm:px-8 py-3.5 sticky top-0 z-40 shadow-xs">
                <div className="max-w-6xl mx-auto flex justify-between items-center">
                    <div className="flex items-center gap-6">
                        <Link href="/admin/dashboard" className="font-serif text-xl font-bold tracking-tight text-neutral-900">
                            Studio Admin
                        </Link>
                        
                        {/* Desktop Links */}
                        <div className="hidden md:flex gap-6 text-xs uppercase tracking-widest font-medium border-l border-neutral-200 pl-6 h-5 items-center">
                            <Link href="/admin/dashboard" className="text-neutral-700 hover:text-neutral-900 transition-colors">
                                Dashboard
                            </Link>
                            <Link href="/admin/settings" className="text-neutral-700 hover:text-neutral-900 transition-colors">
                                Settings
                            </Link>
                            <a href="/" target="_blank" className="text-neutral-400 hover:text-neutral-700 transition-colors">
                                View Site ↗
                            </a>
                        </div>
                    </div>

                    {/* Right Desktop Actions */}
                    <div className="hidden md:flex items-center gap-4">
                        <Button variant="ghost" size="sm" onClick={handleLogout} className="text-xs uppercase tracking-wider">
                            Logout
                        </Button>
                    </div>

                    {/* Mobile Menu Hamburger */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-2 text-neutral-600 hover:text-neutral-900 focus:outline-none"
                        aria-label="Toggle admin menu"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {mobileMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Admin Menu Drawer */}
                {mobileMenuOpen && (
                    <div className="md:hidden pt-4 pb-2 space-y-3 border-t border-neutral-100 mt-3 animate-in slide-in-from-top duration-200">
                        <Link
                            href="/admin/dashboard"
                            onClick={() => setMobileMenuOpen(false)}
                            className="block py-2 text-xs uppercase tracking-widest font-semibold text-neutral-800 border-b border-neutral-100"
                        >
                            Dashboard
                        </Link>
                        <Link
                            href="/admin/settings"
                            onClick={() => setMobileMenuOpen(false)}
                            className="block py-2 text-xs uppercase tracking-widest font-semibold text-neutral-800 border-b border-neutral-100"
                        >
                            Settings
                        </Link>
                        <a
                            href="/"
                            target="_blank"
                            onClick={() => setMobileMenuOpen(false)}
                            className="block py-2 text-xs uppercase tracking-widest font-medium text-neutral-500 border-b border-neutral-100"
                        >
                            View Site ↗
                        </a>
                        <button
                            onClick={() => {
                                setMobileMenuOpen(false);
                                handleLogout();
                            }}
                            className="w-full text-left py-2 text-xs uppercase tracking-widest font-semibold text-red-600"
                        >
                            Logout
                        </button>
                    </div>
                )}
            </header>

            {/* Main Content Area */}
            <main className="flex-1 p-4 sm:p-8 md:p-12">
                <div className="max-w-6xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
