"use client";

import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Artwork } from "@/types/artwork";

interface ArtworkCardProps {
    artwork: Artwork;
    className?: string;
    priority?: boolean;
    onQuickView?: (artwork: Artwork) => void;
}

export function ArtworkCard({ artwork, className, priority = false, onQuickView }: ArtworkCardProps) {
    return (
        <div className={cn("group block w-full transition-all duration-300", className)}>
            {/* Image Framing - Museum Matting Border */}
            <div className="p-3 bg-white border border-neutral-200 shadow-2xs group-hover:border-neutral-400 transition-colors">
                <div className="relative w-full overflow-hidden bg-neutral-100 aspect-[4/5]">
                    <Link href={`/artwork/${artwork.id}`} className="block w-full h-full">
                        {artwork.image ? (
                            <Image
                                src={artwork.image}
                                alt={artwork.title}
                                fill
                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                priority={priority}
                            />
                        ) : (
                            <div className="w-full h-full bg-neutral-100 flex items-center justify-center text-neutral-400 font-sans text-xs uppercase tracking-widest">
                                Artwork Image
                            </div>
                        )}
                    </Link>

                    {/* Minimalist Status Badge */}
                    <div className="absolute top-3 left-3 flex gap-2">
                        <span className={cn(
                            "px-2.5 py-1 text-[9px] font-sans uppercase tracking-[0.2em] font-medium border backdrop-blur-md",
                            artwork.status === "Available"
                                ? "bg-white/90 text-neutral-900 border-neutral-200"
                                : "bg-neutral-900/90 text-neutral-300 border-neutral-700"
                        )}>
                            {artwork.status}
                        </span>
                    </div>

                    {/* Minimalist Hover Quick View Overlay (NO EMOJIS) */}
                    {onQuickView && (
                        <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex justify-center">
                            <button
                                type="button"
                                onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    onQuickView(artwork);
                                }}
                                className="px-5 py-2.5 bg-white text-neutral-900 text-[10px] font-sans uppercase tracking-[0.25em] font-medium shadow-md hover:bg-neutral-900 hover:text-white transition-all transform translate-y-1 group-hover:translate-y-0 duration-300"
                            >
                                QUICK VIEW
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Editorial Caption Details */}
            <div className="pt-4 space-y-1 text-left">
                <div className="flex justify-between items-baseline gap-2">
                    <Link href={`/artwork/${artwork.id}`} className="block">
                        <h3 className="font-serif text-xl text-neutral-900 font-normal leading-snug group-hover:text-neutral-600 transition-colors">
                            {artwork.title}
                        </h3>
                    </Link>
                    <span className="font-serif text-lg font-normal text-neutral-900 whitespace-nowrap">
                        {artwork.price > 0 ? `${artwork.currency}${artwork.price.toLocaleString()}` : "INQUIRE"}
                    </span>
                </div>

                <div className="flex justify-between items-center text-[10px] font-sans uppercase tracking-[0.15em] text-neutral-400 font-medium">
                    <span className="truncate">{artwork.medium}</span>
                    <span>{artwork.type}</span>
                </div>
            </div>
        </div>
    );
}
