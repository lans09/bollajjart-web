import Link from "next/link";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-charcoal/5 bg-background/80 backdrop-blur-sm transition-all">
            <Container className="flex h-20 items-center justify-between">
                <div className="flex items-center gap-2">
                    <Link href="/" className="font-serif text-2xl tracking-tight hover:opacity-80 transition-opacity">
                        bollajjartistry
                    </Link>
                </div>

                <nav className="flex items-center gap-6">
                    <Link href="/" className="hidden md:block text-sm font-medium hover:text-accent transition-colors">
                        Gallery
                    </Link>
                    <Link href="/about" className="hidden md:block text-sm font-medium hover:text-accent transition-colors">
                        About
                    </Link>
                    <Button variant="ghost" size="sm" className="md:hidden">
                        Menu
                    </Button>
                </nav>
            </Container>
        </header>
    );
}
