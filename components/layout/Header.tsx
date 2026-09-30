"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Container } from "../ui/Container";

export function Header() {
    const pathname = usePathname();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    if (pathname?.startsWith('/admin')) {
        return null;
    }

    return (
        <header className="sticky top-0 z-50 w-full border-b border-neutral-800 bg-[#111111]/95 backdrop-blur-md transition-all text-white">
            <Container className="flex h-20 items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <Link href="/" className="relative h-12 w-44 sm:w-48 hover:opacity-80 transition-opacity">
                        <Image
                            src="/images/logo.jpg"
                            alt="Bollajj Artistry"
                            fill
                            className="object-contain object-left mix-blend-screen"
                            priority
                        />
                    </Link>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8 text-[11px] font-sans uppercase tracking-[0.2em]">
                    <Link href="/#gallery" className="text-neutral-300 hover:text-white transition-colors font-medium">
                        Collection
                    </Link>
                    <Link href="/about" className="text-neutral-300 hover:text-white transition-colors font-medium">
                        About
                    </Link>
                </nav>

                {/* Mobile Menu Toggle Button */}
                <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="md:hidden p-2 text-neutral-300 hover:text-white focus:outline-none"
                    aria-label="Toggle mobile menu"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {mobileMenuOpen ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        )}
                    </svg>
                </button>
            </Container>

            {/* Mobile Navigation Drawer Overlay */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-[#111111] border-b border-neutral-800 px-6 py-6 space-y-4 animate-in slide-in-from-top duration-200">
                    <Link
                        href="/#gallery"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-2 text-xs font-sans uppercase tracking-[0.2em] text-neutral-300 hover:text-white"
                    >
                        Collection
                    </Link>
                    <Link
                        href="/about"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-2 text-xs font-sans uppercase tracking-[0.2em] text-neutral-300 hover:text-white"
                    >
                        About
                    </Link>
                </div>
            )}
        </header>
    );
}
