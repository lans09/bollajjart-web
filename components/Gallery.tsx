"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Artwork } from "@/types/artwork";
import { ArtworkCard } from "@/components/ui/ArtworkCard";
import { QuickViewModal } from "@/components/QuickViewModal";

interface GalleryProps {
    initialArtworks: Artwork[];
    whatsappNumber?: string;
    categories?: string[];
}

export function Gallery({ initialArtworks, whatsappNumber = "447000000000", categories = ["Physical", "Fine Art Print", "Originals"] }: GalleryProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [filterType, setFilterType] = useState<string>("All");
    const [filterStatus, setFilterStatus] = useState<"All" | "Available" | "Sold">("All");
    const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);

    const categoryFilters = useMemo(() => {
        const list = categories && categories.length > 0 ? categories : ["Physical", "Fine Art Print", "Originals"];
        return ["All", ...list];
    }, [categories]);

    const filteredArtworks = useMemo(() => {
        return initialArtworks.filter((art) => {
            if (filterType !== "All") {
                const targetType = filterType.toLowerCase();
                const matchType = art.type?.toLowerCase() === targetType;
                const matchTag = art.tags?.some((t) => t.toLowerCase() === targetType);
                const matchMedium = art.medium?.toLowerCase().includes(targetType);

                if (!matchType && !matchTag && !matchMedium) return false;
            }
            if (filterStatus !== "All" && art.status !== filterStatus) return false;

            if (searchQuery.trim() !== "") {
                const query = searchQuery.toLowerCase();
                const matchesTitle = art.title.toLowerCase().includes(query);
                const matchesMedium = art.medium.toLowerCase().includes(query);
                const matchesTags = art.tags?.some((t) => t.toLowerCase().includes(query));

                if (!matchesTitle && !matchesMedium && !matchesTags) {
                    return false;
                }
            }

            return true;
        });
    }, [initialArtworks, filterType, filterStatus, searchQuery]);

    return (
        <div className="space-y-12">
            {/* Minimalist Editorial Filter Bar */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-neutral-200">
                {/* Clean Filter Tabs */}
                <div className="flex flex-wrap items-center justify-center gap-6 text-[11px] font-sans uppercase tracking-[0.2em]">
                    {categoryFilters.map((type) => (
                        <button
                            key={type}
                            onClick={() => setFilterType(type)}
                            className={`pb-1 transition-all font-medium ${
                                filterType === type
                                    ? "text-neutral-900 border-b-2 border-neutral-900 font-semibold"
                                    : "text-neutral-400 hover:text-neutral-700 border-b-2 border-transparent"
                            }`}
                        >
                            {type === "All" ? "All Works" : type}
                        </button>
                    ))}
                    <span className="text-neutral-300">|</span>
                    {(["All", "Available", "Sold"] as const).map((status) => (
                        <button
                            key={status}
                            onClick={() => setFilterStatus(status)}
                            className={`pb-1 transition-all font-medium ${
                                filterStatus === status
                                    ? "text-neutral-900 border-b-2 border-neutral-900 font-semibold"
                                    : "text-neutral-400 hover:text-neutral-700 border-b-2 border-transparent"
                            }`}
                        >
                            {status === "All" ? "All Status" : status}
                        </button>
                    ))}
                </div>

                {/* Minimalist Underlined Search Bar */}
                <div className="relative w-full md:w-72">
                    <input
                        type="text"
                        placeholder="SEARCH PORTFOLIO..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pb-1 text-[11px] font-sans tracking-[0.15em] uppercase bg-transparent border-b border-neutral-300 focus:outline-none focus:border-neutral-900 transition-colors text-neutral-900 placeholder:text-neutral-400"
                    />
                    {searchQuery && (
                        <button
                            onClick={() => setSearchQuery("")}
                            className="absolute right-0 top-0 text-[10px] text-neutral-400 hover:text-neutral-900 uppercase tracking-widest font-sans"
                        >
                            CLEAR
                        </button>
                    )}
                </div>
            </div>

            {/* Results Count & Reset */}
            <div className="flex justify-between items-center text-[11px] font-sans uppercase tracking-[0.15em] text-neutral-400">
                <span>{filteredArtworks.length} {filteredArtworks.length === 1 ? 'ARTWORK' : 'ARTWORKS'} DISPLAYED</span>
                {(searchQuery || filterType !== "All" || filterStatus !== "All") && (
                    <button
                        onClick={() => {
                            setSearchQuery("");
                            setFilterType("All");
                            setFilterStatus("All");
                        }}
                        className="text-neutral-900 hover:underline font-medium"
                    >
                        RESET FILTERS
                    </button>
                )}
            </div>

            {/* Grid Layout */}
            <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12"
            >
                <AnimatePresence mode="popLayout">
                    {filteredArtworks.map((artwork, index) => (
                        <motion.div
                            key={artwork.id}
                            layout
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 15 }}
                            transition={{ duration: 0.4 }}
                        >
                            <ArtworkCard
                                artwork={artwork}
                                priority={index < 3}
                                onQuickView={(art) => setSelectedArtwork(art)}
                            />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            {filteredArtworks.length === 0 && (
                <div className="text-center py-24 border border-neutral-200 bg-[#F5F4F0] p-8 space-y-4">
                    <p className="text-neutral-800 font-serif text-2xl font-normal">No artworks found in this selection.</p>
                    <p className="text-[11px] font-sans tracking-[0.15em] text-neutral-400 uppercase">Adjust your search query or filter parameters.</p>
                    <button
                        onClick={() => {
                            setSearchQuery("");
                            setFilterType("All");
                            setFilterStatus("All");
                        }}
                        className="px-6 py-2.5 border border-neutral-900 text-neutral-900 text-[10px] font-sans uppercase tracking-[0.2em] hover:bg-neutral-900 hover:text-white transition-all font-medium"
                    >
                        RESET ALL FILTERS
                    </button>
                </div>
            )}

            {/* Quick View Modal */}
            <QuickViewModal
                artwork={selectedArtwork}
                whatsappNumber={whatsappNumber}
                onClose={() => setSelectedArtwork(null)}
            />
        </div>
    );
}
