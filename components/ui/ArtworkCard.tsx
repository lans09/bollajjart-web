import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Artwork } from "@/types/artwork";

interface ArtworkCardProps {
    artwork: Artwork;
    className?: string;
    priority?: boolean;
}

export function ArtworkCard({ artwork, className, priority = false }: ArtworkCardProps) {
    return (
        <Link
            href={`/artwork/${artwork.id}`}
            className={cn("group block w-full hover-lift", className)}
        >
            <div className="relative w-full overflow-hidden bg-gray-100 mb-3 aspect-[3/4] md:aspect-auto">
                {/* Note: In a real app, aspect-ratio should match the image natural ratio or use a consistent grid. 
             Using 'aspect-auto' with object-fit cover or strict aspects. 
             For now, enforcing a clean ratio or natural flow. */}
                <div className="relative w-full h-full aspect-[4/5] object-cover transition-transform duration-700 ease-out group-hover:scale-105">
                    {/* Placeholder for real image implementation. Using placeholder color if no image. */}
                    {artwork.image ? (
                        <Image
                            src={artwork.image}
                            alt={artwork.title}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            priority={priority}
                        />
                    ) : (
                        <div className="w-full h-full bg-charcoal/10 flex items-center justify-center text-charcoal/20">No Image</div>
                    )}

                    {/* Overlay status if sold */}
                    {artwork.status === "Sold" && (
                        <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
                            <span className="bg-white px-3 py-1 text-xs uppercase tracking-widest font-medium border border-charcoal/20">
                                Sold
                            </span>
                        </div>
                    )}
                </div>
            </div>

            <div className="space-y-1">
                <h3 className="font-serif text-lg leading-tight group-hover:text-accent transition-colors">
                    {artwork.title}
                </h3>
                <div className="flex justify-between items-baseline text-sm text-charcoal/70 font-sans">
                    <span>{artwork.medium}</span>
                    <span>{artwork.price > 0 ? `${artwork.currency}${artwork.price.toLocaleString()}` : "Inquire"}</span>
                </div>
                <div className="text-xs text-charcoal/50 uppercase tracking-wide">
                    {artwork.type}
                </div>
            </div>
        </Link>
    );
}
