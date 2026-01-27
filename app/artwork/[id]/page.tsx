import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { getArtworkById, getArtworks } from "@/lib/db";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

// This is correct even for Next.js 15
type Params = Promise<{ id: string }>;

export async function generateStaticParams() {
    const artworks = await getArtworks();
    return artworks.map((artwork) => ({
        id: artwork.id,
    }));
}

export default async function ArtworkPage(props: { params: Params }) {
    const params = await props.params;
    const artwork = await getArtworkById(params.id);

    if (!artwork) {
        notFound();
    }

    // TODO: Get phone number from config
    const whatsAppLink = getWhatsAppLink(artwork, "1234567890");

    return (
        <div className="min-h-screen py-12 md:py-20 bg-background quiet-fade">
            <Container>
                <Link
                    href="/"
                    className="inline-flex items-center text-sm text-charcoal/50 hover:text-charcoal transition-colors mb-8 md:mb-12"
                >
                    ← Back to Gallery
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
                    {/* Image Section */}
                    <div className="relative w-full aspect-[4/5] bg-gray-100 overflow-hidden">
                        {/* Use real image */}
                        {artwork.image ? (
                            <Image
                                src={artwork.image}
                                alt={artwork.title}
                                fill
                                className="object-contain p-4 md:p-8" // "Room to breathe" - using contain with padding to simulate matting/gallery wall
                                priority
                            />
                        ) : (
                            <div className="absolute inset-0 flex items-center justify-center text-charcoal/20">No Image</div>
                        )}
                    </div>

                    {/* Details Section */}
                    <div className="space-y-8 lg:sticky lg:top-32">
                        <div>
                            <h1 className="font-serif text-3xl md:text-4xl text-charcoal mb-2">
                                {artwork.title}
                            </h1>
                            <p className="text-xl text-charcoal/60 font-light">
                                {artwork.medium}
                            </p>
                        </div>

                        <div className="space-y-4 py-8 border-t border-b border-charcoal/10">
                            <div className="flex justify-between">
                                <span className="text-sm uppercase tracking-wide text-charcoal/50">Details</span>
                                <span className="text-charcoal text-right">
                                    {artwork.type} {artwork.dimensions && `— ${artwork.dimensions}`}
                                </span>
                            </div>

                            {artwork.materials && (
                                <div className="flex justify-between">
                                    <span className="text-sm uppercase tracking-wide text-charcoal/50">Materials</span>
                                    <span className="text-charcoal text-right">{artwork.materials}</span>
                                </div>
                            )}

                            <div className="flex justify-between items-center">
                                <span className="text-sm uppercase tracking-wide text-charcoal/50">Status</span>
                                <span className={cn(
                                    "px-3 py-1 text-sm font-medium border",
                                    artwork.status === "Available" ? "border-green-200 text-green-800 bg-green-50" : "border-charcoal/20 text-charcoal/60 bg-gray-50"
                                )}>
                                    {artwork.status}
                                </span>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-baseline gap-4">
                                <span className="text-3xl font-serif text-charcoal">
                                    {artwork.price > 0 ? `${artwork.currency}${artwork.price.toLocaleString()}` : "Inquire for Price"}
                                </span>
                            </div>

                            {artwork.status === "Available" ? (
                                <Button
                                    as="a"
                                    href={whatsAppLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    size="lg"
                                    className="w-full md:w-auto"
                                >
                                    Inquire via WhatsApp
                                </Button>
                            ) : (
                                <Button disabled size="lg" className="w-full md:w-auto opacity-50 cursor-not-allowed">
                                    {artwork.status === "Sold" ? "Sold" : "Reserved"}
                                </Button>
                            )}

                            <p className="text-xs text-charcoal/40 max-w-sm">
                                Inquiries are handled directly via WhatsApp with the studio.
                                {artwork.type === "Digital" && " Digital artworks include a usage license."}
                            </p>
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 pt-4">
                            {artwork.tags.map(tag => (
                                <span key={tag} className="text-xs text-charcoal/40 px-2 py-1 bg-charcoal/5 rounded-full">
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    );
}
