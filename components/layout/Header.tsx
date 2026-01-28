import Link from "next/link";
import Image from "next/image";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-charcoal/5 bg-black backdrop-blur-sm transition-all">
            <Container className="flex h-20 items-center justify-between">
                <div className="flex items-center gap-2">
                    <Link href="/" className="relative h-12 w-48 hover:opacity-80 transition-opacity">
                        <Image
                            src="/images/logo.jpg"
                            alt="Bollajj Artistry"
                            fill
                            className="object-contain object-left"
                            priority
                        />
                    </Link>
                </div>

                <nav className="flex items-center gap-6">
                    <Link href="/" className="hidden md:block text-sm font-medium text-white hover:text-accent transition-colors">
                        Gallery
                    </Link>
                    <Link href="/about" className="hidden md:block text-sm font-medium text-white hover:text-accent transition-colors">
                        About
                    </Link>
                    <Button variant="ghost" size="sm" className="md:hidden text-white/70 hover:text-white">
                        Menu
                    </Button>
                </nav>
            </Container>
        </header>
    );
}
