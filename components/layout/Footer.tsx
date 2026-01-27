import { Container } from "../ui/Container";

export function Footer() {
    return (
        <footer className="border-t border-charcoal/5 py-12 bg-background mt-auto">
            <Container className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="text-center md:text-left">
                    <h3 className="font-serif text-lg">bollajjartistry</h3>
                    <p className="text-sm text-charcoal/60 mt-1">
                        Curated artistic space.
                    </p>
                </div>

                <div className="flex gap-6 mt-4 md:mt-0 text-sm font-medium text-charcoal/80">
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
