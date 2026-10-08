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
    categoryStories?: Record<string, string>;
}

export function Gallery({
    initialArtworks,
    whatsappNumber = "447000000000",
    categories = ["Physical", "Fine Art Print", "Originals"],
    categoryStories,
}: GalleryProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [filterType, setFilterType] = useState<string>("All");
    const [filterStatus, setFilterStatus] = useState<"All" | "Available" | "Sold">("All");
    const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);

    const categoryFilters = useMemo(() => {
        const list = categories && categories.length > 0 ? categories : ["Physical", "Fine Art Print", "Originals"];
        return ["All", ...list];
    }, [categories]);

    // Curatorial stories for each category - seamlessly editable via admin
    const activeStory = useMemo(() => {
        if (categoryStories) {
            if (filterType === "All" && categoryStories["All"]) {
                return categoryStories["All"];
            }
            if (categoryStories[filterType]) {
                return categoryStories[filterType];
            }
        }
        const defaults: Record<string, string> = {
            "All": "A curated anthology of Bolaji's figurative and portrait studies, chronicling human resilience, expression, and the beauty found within everyday struggle.",
            "Physical": "Original tangible masterpieces crafted with raw charcoal, layered textures, and archival sealants for discerning collectors.",
            "Fine Art Print": "Museum-grade giclée reproductions on heavyweight archival cotton rag, capturing every delicate gradient and stroke.",
            "Originals": "One-of-a-kind studio originals documenting profound human expressions, societal struggles, and emotional resilience.",
            "Larger Than Life": "Monumental portraits that magnify the human spirit, confronting the viewer with scale, visceral emotion, and raw presence.",
            "The Fence": "An evocative series examining barriers, confinement, and the longing for freedom through intense contrasts of shadow and light.",
            "Beauty in the Struggle": "The signature suite documenting how ordinary people navigate adversity, uncovering dignity, joy, and unyielding triumph in the process.",
            "Independent Works": "Singular studio explorations in charcoal and mixed mediums, capturing intimate, spontaneous moments of human contemplation."
        };
        return defaults[filterType] || `Curated charcoal studies exploring human emotion and form in the ${filterType} collection.`;
    }, [categoryStories, filterType]);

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
                const matchesTags = art.tags?.some((t) => t.toLowerCase() === query);

                if (!matchesTitle && !matchesMedium && !matchesTags) {
                    return false;
                }
            }

            return true;
        });
    }, [initialArtworks, filterType, filterStatus, searchQuery]);

    const isFiltered = searchQuery !== "" || filterType !== "All" || filterStatus !== "All";

    const resetFilters = () => {
        setSearchQuery("");
        setFilterType("All");
        setFilterStatus("All");
    };

    return (
        <div className="space-y-12">
            {/* Gallery Navigation & Filter Bar */}
            <div className="space-y-6 pb-6 border-b border-neutral-200">
                {/* Primary Series & Collection Tabs */}
                <div className="flex items-center justify-start sm:justify-center overflow-x-auto no-scrollbar gap-8 pb-1">
                    {categoryFilters.map((type) => {
                        const isActive = filterType === type;
                        return (
                            <button
                                key={type}
                                onClick={() => setFilterType(type)}
                                className={`shrink-0 pb-2 text-[11px] sm:text-xs font-sans uppercase tracking-[0.22em] transition-all relative ${
                                    isActive
                                        ? "text-neutral-950 font-semibold"
                                        : "text-neutral-400 hover:text-neutral-800 font-medium"
                                }`}
                            >
                                {type === "All" ? "All Works" : type}
                                {isActive && (
                                    <motion.div
                                        layoutId="activeCategoryIndicator"
                                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-neutral-950"
                                        transition={{ duration: 0.25 }}
                                    />
                                )}
                            </button>
                        );
                    })}
                </div>

                {/* Secondary Utility Controls Bar */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-2">
                    {/* Status Toggle Pills */}
                    <div className="flex items-center gap-1.5 p-1 bg-neutral-100 rounded-xs">
                        {(["All", "Available", "Sold"] as const).map((status) => {
                            const isActive = filterStatus === status;
                            return (
                                <button
                                    key={status}
                                    onClick={() => setFilterStatus(status)}
                                    className={`px-3 py-1.5 text-[10px] font-sans uppercase tracking-[0.18em] transition-all rounded-2xs ${
                                        isActive
                                            ? "bg-neutral-900 text-white font-medium shadow-2xs"
                                            : "text-neutral-500 hover:text-neutral-900 font-normal"
                                    }`}
                                >
                                    {status === "All" ? "All Status" : status}
                                </button>
                            );
                        })}
                    </div>

                    {/* Results Count & Reset Filter */}
                    <div className="flex items-center gap-4 text-[11px] font-sans uppercase tracking-[0.18em] text-neutral-400">
                        <span>
                            {filteredArtworks.length} {filteredArtworks.length === 1 ? "Artwork" : "Artworks"}
                        </span>
                        {isFiltered && (
                            <>
                                <span className="text-neutral-300">•</span>
                                <button
                                    onClick={resetFilters}
                                    className="text-neutral-900 hover:underline font-medium cursor-pointer"
                                >
                                    Reset Filters
                                </button>
                            </>
                        )}
                    </div>

                    {/* Minimalist Search Input */}
                    <div className="relative w-full md:w-64">
                        <div className="relative flex items-center">
                            <svg
                                className="absolute left-0 w-3.5 h-3.5 text-neutral-400 pointer-events-none"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                />
                            </svg>
                            <input
                                type="text"
                                placeholder="SEARCH PORTFOLIO..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-6 pr-12 pb-1 text-[11px] font-sans tracking-[0.15em] uppercase bg-transparent border-b border-neutral-300 focus:outline-none focus:border-neutral-900 transition-colors text-neutral-900 placeholder:text-neutral-400"
                            />
                            {searchQuery && (
                                <button
                                    onClick={() => setSearchQuery("")}
                                    className="absolute right-0 text-[10px] text-neutral-400 hover:text-neutral-900 uppercase tracking-widest font-sans"
                                >
                                    CLEAR
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Curatorial Story Inscription - Pure Museum Wall Elegance */}
            {activeStory && (
                <AnimatePresence mode="wait">
                    <motion.div
                        key={filterType}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="text-center py-2 px-4 max-w-2xl mx-auto space-y-3"
                    >
                        <div className="flex items-center justify-center gap-3">
                            <span className="w-8 h-[1px] bg-neutral-300" />
                            <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-[#D4AF37] font-semibold">
                                {filterType === "All" ? "Collection Overview" : filterType}
                            </span>
                            <span className="w-8 h-[1px] bg-neutral-300" />
                        </div>

                        <p className="font-serif italic text-base sm:text-lg text-neutral-600 leading-relaxed font-light">
                            &ldquo;{activeStory}&rdquo;
                        </p>
                    </motion.div>
                </AnimatePresence>
            )}

            {/* Artworks Grid Layout */}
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
                            transition={{ duration: 0.35 }}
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

            {/* Empty State */}
            {filteredArtworks.length === 0 && (
                <div className="text-center py-20 border border-neutral-200 bg-[#F5F4F0] p-8 space-y-4">
                    <p className="text-neutral-800 font-serif text-2xl font-normal">
                        No artworks found in this selection.
                    </p>
                    <p className="text-[11px] font-sans tracking-[0.15em] text-neutral-400 uppercase">
                        Try selecting another category or resetting your search filter.
                    </p>
                    <button
                        onClick={resetFilters}
                        className="px-6 py-2.5 border border-neutral-900 text-neutral-900 text-[10px] font-sans uppercase tracking-[0.2em] hover:bg-neutral-900 hover:text-white transition-all font-medium cursor-pointer"
                    >
                        Reset All Filters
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
