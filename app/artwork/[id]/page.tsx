import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { getArtworkById, getArtworks, getSiteSettings } from "@/lib/db";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { ArtworkEmailDossier } from "@/components/ArtworkEmailDossier";

type Params = Promise<{ id: string }>;

export const dynamic = 'force-dynamic';

export async function generateStaticParams() {
    const artworks = await getArtworks();
    return artworks.map((artwork) => ({
        id: artwork.id,
    }));
}

export async function generateMetadata(props: { params: Params }): Promise<Metadata> {
    const params = await props.params;
    const artwork = await getArtworkById(params.id);
    if (!artwork) {
        return { title: "Artwork Not Found | Bollajjartistry" };
    }
    return {
        title: `${artwork.title} | Bollajjartistry`,
        description: artwork.description || `${artwork.title} - ${artwork.medium} (${artwork.type}) by Bollajjartistry.`,
        openGraph: {
            title: artwork.title,
            description: artwork.description || `${artwork.medium} artwork by Bollajjartistry`,
            images: artwork.image ? [{ url: artwork.image }] : [],
        },
    };
}

export default async function ArtworkPage(props: { params: Params }) {
    const params = await props.params;
    const [artwork, settings] = await Promise.all([
        getArtworkById(params.id),
        getSiteSettings(),
    ]);

    if (!artwork) {
        notFound();
    }

    const whatsAppLink = getWhatsAppLink(artwork, settings.whatsappNumber || "447000000000");

    return (
        <div className="min-h-screen py-8 md:py-16 bg-[#FAF9F6] text-neutral-900 font-sans">
            <Container>
                {/* Back to Collection */}
                <Link
                    href="/"
                    className="inline-flex items-center text-xs font-sans uppercase tracking-[0.2em] text-neutral-500 hover:text-neutral-900 transition-colors mb-6 md:mb-10 font-medium"
                >
                    ← Back to Portfolio
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
                    {/* Artwork Presentation Frame */}
                    <div className="lg:col-span-7">
                        <div className="p-3 sm:p-6 bg-white border border-neutral-200 shadow-sm rounded-sm">
                            <div className="relative w-full aspect-[4/5] bg-neutral-100 overflow-hidden">
                                {artwork.image ? (
                                    <Image
                                        src={artwork.image}
                                        alt={artwork.title}
                                        fill
                                        className="object-contain p-2 md:p-4"
                                        priority
                                    />
                                ) : (
                                    <div className="absolute inset-0 flex items-center justify-center text-neutral-400 text-xs font-sans uppercase tracking-widest">
                                        No Image Available
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Artwork Details & Acquisition */}
                    <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
                        <div className="space-y-2">
                            <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-neutral-500 font-medium block">
                                {artwork.type} • {artwork.medium}
                            </span>
                            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-neutral-900 font-normal leading-tight">
                                {artwork.title}
                            </h1>
                            <p className="font-serif text-2xl sm:text-3xl text-neutral-900 pt-2 font-normal">
                                {artwork.price > 0 ? `${artwork.currency}${artwork.price.toLocaleString()}` : "Inquire for Price"}
                            </p>
                        </div>

                        {artwork.description && (
                            <p className="text-neutral-600 font-serif italic text-base leading-relaxed border-l border-neutral-300 pl-4 py-1">
                                &quot;{artwork.description}&quot;
                            </p>
                        )}

                        <div className="space-y-3 py-6 border-t border-b border-neutral-200 text-xs font-sans">
                            <div className="flex justify-between">
                                <span className="uppercase tracking-[0.15em] text-neutral-400 font-medium">Medium</span>
                                <span className="text-neutral-900 font-medium">{artwork.medium}</span>
                            </div>
                            {artwork.dimensions && (
                                <div className="flex justify-between">
                                    <span className="uppercase tracking-[0.15em] text-neutral-400 font-medium">Dimensions</span>
                                    <span className="text-neutral-900 font-medium">{artwork.dimensions}</span>
                                </div>
                            )}
                            {artwork.materials && (
                                <div className="flex justify-between">
                                    <span className="uppercase tracking-[0.15em] text-neutral-400 font-medium">Materials</span>
                                    <span className="text-neutral-900 font-medium">{artwork.materials}</span>
                                </div>
                            )}
                            <div className="flex justify-between items-center">
                                <span className="uppercase tracking-[0.15em] text-neutral-400 font-medium">Availability</span>
                                <span className="text-neutral-900 font-medium uppercase tracking-widest">{artwork.status}</span>
                            </div>
                        </div>

                        {/* Direct Acquisition Action Button */}
                        <div className="space-y-4 pt-2">
                            {artwork.status === "Available" ? (
                                <a
                                    href={whatsAppLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block w-full py-4 bg-neutral-900 text-white font-sans text-xs uppercase tracking-[0.25em] hover:bg-black transition-all text-center font-medium shadow-md"
                                >
                                    Inquire via WhatsApp
                                </a>
                            ) : (
                                <button
                                    disabled
                                    className="block w-full py-4 border border-neutral-300 text-neutral-400 font-sans text-xs uppercase tracking-[0.25em] cursor-not-allowed text-center font-medium"
                                >
                                    {artwork.status === "Sold" ? "ACQUIRED / SOLD" : "RESERVED"}
                                </button>
                            )}

                            <p className="text-[11px] font-sans text-neutral-400 leading-relaxed text-center">
                                Direct studio inquiries are answered personally via WhatsApp. Includes signed Certificate of Authenticity.
                            </p>

                            <ArtworkEmailDossier
                                artworkId={artwork.id}
                                artworkTitle={artwork.title}
                                autoSendOnView={true}
                            />
                        </div>

                        {/* Tags */}
                        {artwork.tags && artwork.tags.length > 0 && (
                            <div className="flex flex-wrap gap-2 pt-4">
                                {artwork.tags.map(tag => (
                                    <span key={tag} className="text-[10px] font-sans uppercase tracking-widest text-neutral-500 px-2.5 py-1 bg-neutral-200/60 rounded-sm">
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </Container>
        </div>
    );
}
