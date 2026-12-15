"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Artwork } from "@/types/artwork";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { ArtworkEmailDossier } from "@/components/ArtworkEmailDossier";

interface QuickViewModalProps {
    artwork: Artwork | null;
    whatsappNumber: string;
    onClose: () => void;
}

export function QuickViewModal({ artwork, whatsappNumber, onClose }: QuickViewModalProps) {
    if (!artwork) return null;

    const whatsAppLink = getWhatsAppLink(artwork, whatsappNumber);

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 overflow-y-auto bg-black/80 backdrop-blur-md">
                {/* Backdrop Click */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0"
                />

                {/* Modal Container */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.98, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98, y: 10 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="relative w-full max-w-4xl bg-[#FAF9F6] border border-neutral-300 shadow-2xl overflow-hidden z-10 my-8 text-neutral-900"
                >
                    {/* Minimalist Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 z-20 w-8 h-8 flex items-center justify-center border border-neutral-300 bg-white hover:bg-neutral-900 hover:text-white text-neutral-700 transition-colors font-sans text-xs uppercase tracking-widest"
                        aria-label="Close modal"
                    >
                        ✕
                    </button>

                    <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
                        {/* Image Section */}
                        <div className="md:col-span-6 bg-white p-6 md:p-8 border-b md:border-b-0 md:border-r border-neutral-200 flex items-center justify-center">
                            <div className="relative w-full aspect-[4/5] bg-neutral-50 overflow-hidden">
                                {artwork.image ? (
                                    <Image
                                        src={artwork.image}
                                        alt={artwork.title}
                                        fill
                                        className="object-contain p-2"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-neutral-400 font-sans text-xs uppercase tracking-widest">
                                        No Image Preview
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Editorial Details Section */}
                        <div className="md:col-span-6 p-8 md:p-10 flex flex-col justify-between space-y-6">
                            <div className="space-y-4">
                                <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-neutral-400 font-medium block">
                                    {artwork.type} • {artwork.medium}
                                </span>

                                <h2 className="font-serif text-3xl md:text-4xl text-neutral-900 font-normal leading-tight">
                                    {artwork.title}
                                </h2>

                                <p className="font-serif text-2xl text-neutral-800">
                                    {artwork.price > 0 ? `${artwork.currency}${artwork.price.toLocaleString()}` : "Inquire for Price"}
                                </p>

                                <div className="py-4 border-t border-b border-neutral-200 space-y-2 text-xs font-sans">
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
                                    <div className="flex justify-between">
                                        <span className="uppercase tracking-[0.15em] text-neutral-400 font-medium">Status</span>
                                        <span className="text-neutral-900 font-medium uppercase tracking-widest">{artwork.status}</span>
                                    </div>
                                </div>

                                {artwork.description && (
                                    <p className="text-xs text-neutral-600 font-serif italic leading-relaxed">
                                        &quot;{artwork.description}&quot;
                                    </p>
                                )}
                            </div>

                            <div className="space-y-3 pt-6 border-t border-neutral-200">
                                {artwork.status === "Available" ? (
                                    <a
                                        href={whatsAppLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="block w-full py-3.5 bg-neutral-900 text-white font-sans text-[11px] uppercase tracking-[0.25em] hover:bg-black transition-all text-center font-medium"
                                    >
                                        Inquire via WhatsApp
                                    </a>
                                ) : (
                                    <button disabled className="block w-full py-3.5 border border-neutral-300 text-neutral-400 font-sans text-[11px] uppercase tracking-[0.25em] cursor-not-allowed text-center font-medium">
                                        {artwork.status === "Sold" ? "ACQUIRED / SOLD" : "RESERVED"}
                                    </button>
                                )}

                                <ArtworkEmailDossier
                                    artworkId={artwork.id}
                                    artworkTitle={artwork.title}
                                    compact={true}
                                    autoSendOnView={false}
                                />

                                <div className="flex justify-between items-center text-[10px] font-sans uppercase tracking-[0.15em] text-neutral-400 pt-2">
                                    <Link
                                        href={`/artwork/${artwork.id}`}
                                        className="text-neutral-900 hover:underline font-medium"
                                        onClick={onClose}
                                    >
                                        VIEW ARTWORK PAGE →
                                    </Link>
                                    <span>STUDIO CERTIFIED</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
