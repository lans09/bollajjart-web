"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Artwork } from "@/types/artwork";
import { ArtworkCard } from "@/components/ui/ArtworkCard";
import { Button } from "@/components/ui/Button";

interface GalleryProps {
    initialArtworks: Artwork[];
}

export function Gallery({ initialArtworks }: GalleryProps) {
    const [filterType, setFilterType] = useState<"All" | "Physical" | "Digital">("All");

    const filteredArtworks = useMemo(() => {
        return initialArtworks.filter((art) => {
            if (filterType !== "All" && art.type !== filterType) return false;
            return true;
        });
    }, [initialArtworks, filterType]);

    return (
        <div className="space-y-12">
            {/* Filter Controls */}
            <div className="flex justify-center gap-4">
                {["All", "Physical", "Digital"].map((type) => (
                    <Button
                        key={type}
                        variant={filterType === type ? "primary" : "ghost"}
                        size="sm"
                        onClick={() => setFilterType(type as any)}
                        className="capitalize relative"
                    >
                        {type}
                        {filterType === type && (
                            <motion.div
                                layoutId="activeFilter"
                                className="absolute inset-0 bg-charcoal/5 rounded-sm -z-10"
                                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                            />
                        )}
                    </Button>
                ))}
            </div>

            {/* Masonry Grid */}
            <motion.div
                layout
                className="columns-1 md:columns-2 lg:columns-3 gap-8 md:gap-12 space-y-8 md:space-y-12"
            >
                <AnimatePresence mode="popLayout">
                    {filteredArtworks.map((artwork, index) => (
                        <motion.div
                            key={artwork.id}
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3 }}
                            className="break-inside-avoid mb-8 md:mb-12"
                        >
                            <ArtworkCard
                                artwork={artwork}
                                priority={index < 3}
                            />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            {filteredArtworks.length === 0 && (
                <div className="text-center py-20 text-charcoal/40">
                    No artworks found matching your criteria.
                </div>
            )}
        </div>
    );
}
