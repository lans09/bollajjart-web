"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Container } from "../ui/Container";

export function Footer() {
    const pathname = usePathname();

    if (pathname?.startsWith('/admin')) {
        return null;
    }

    return (
        <footer className="border-t border-charcoal/5 py-12 bg-background mt-auto">
            <Container className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="text-center md:text-left flex flex-col items-center md:items-start gap-2">
                    <div className="relative h-12 w-48 bg-[#111111] px-2 py-1 rounded-xs overflow-hidden">
                        <Image
                            src="/images/logo.jpg"
                            alt="Bollajj Artistry"
                            fill
                            className="object-contain object-center md:object-left mix-blend-screen p-1"
                        />
                    </div>
                    <p className="text-sm text-charcoal/60 mt-1">
                        Curated artistic space.
                    </p>
                </div>

                <div className="flex items-center gap-6 mt-4 md:mt-0 text-sm font-medium text-charcoal/80">
                    <Link href="/about" className="hover:text-accent transition-colors">
                        About
                    </Link>
                    <a href="https://instagram.com/bollajjartistry" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                        Instagram
                    </a>
                    <a href="mailto:contact@bollajjartistry.com" className="hover:text-accent transition-colors">
                        Contact
                    </a>
                </div>

                <div className="text-xs text-charcoal/40 md:ml-auto">
                    &copy; {new Date().getFullYear()} bollajjartistry. All rights reserved.
                </div>
            </Container>
        </footer>
    );
}
