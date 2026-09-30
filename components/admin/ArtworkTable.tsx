"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Artwork } from "@/types/artwork";

export function ArtworkTable({ initialArtworks }: { initialArtworks: Artwork[] }) {
    const router = useRouter();
    const [deletedIds, setDeletedIds] = useState<Set<string>>(new Set());
    const [artworks, setArtworks] = useState<Artwork[]>(initialArtworks);
    const [deleting, setDeleting] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState<string>("All");

    useEffect(() => {
        setArtworks(initialArtworks.filter((art) => !deletedIds.has(art.id)));
    }, [initialArtworks, deletedIds]);

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this artwork?")) return;

        setDeleting(id);
        try {
            const res = await fetch(`/api/artworks/${id}`, { method: "DELETE" });

            if (res.status === 401) {
                alert("Your session has expired. Please log in again.");
                router.push("/admin/login");
                return;
            }

            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                throw new Error(data.error || "Failed to delete artwork");
            }

            // Immediately reflect removal in UI and prevent revival
            setDeletedIds((prev) => new Set(prev).add(id));
            setArtworks((prev) => prev.filter((art) => art.id !== id));
            router.refresh();
        } catch (error: any) {
            console.error("Delete error:", error);
            alert(error?.message || "Error deleting artwork");
        } finally {
            setDeleting(null);
        }
    };

    const filteredArtworks = artworks.filter((art) => {
        if (statusFilter !== "All" && art.status !== statusFilter) return false;
        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            const matchTitle = art.title?.toLowerCase().includes(q);
            const matchMedium = art.medium?.toLowerCase().includes(q);
            const matchType = art.type?.toLowerCase().includes(q);
            return matchTitle || matchMedium || matchType;
        }
        return true;
    });

    return (
        <div className="space-y-4">
            {/* Filter & Search Toolbar */}
            <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 bg-white p-3 border border-neutral-200 shadow-2xs">
                <div className="relative flex-1">
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search artworks by title, medium, category..."
                        className="w-full h-9 pl-3 pr-8 text-xs font-sans border border-neutral-200 focus:outline-none focus:border-neutral-900 placeholder:text-neutral-400"
                    />
                    {searchQuery && (
                        <button
                            type="button"
                            onClick={() => setSearchQuery("")}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-neutral-400 hover:text-neutral-800"
                        >
                            ✕
                        </button>
                    )}
                </div>

                <div className="flex items-center gap-2">
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="h-9 px-3 text-xs font-sans border border-neutral-200 bg-white focus:outline-none focus:border-neutral-900"
                    >
                        <option value="All">All Statuses</option>
                        <option value="Available">Available</option>
                        <option value="Sold">Sold</option>
                        <option value="Reserved">Reserved</option>
                    </select>

                    <span className="text-[11px] font-sans text-neutral-400 whitespace-nowrap px-1">
                        Showing {filteredArtworks.length} of {artworks.length}
                    </span>
                </div>
            </div>

            {/* Desktop Table View (Hidden on mobile) */}
            <div className="hidden md:block bg-white border border-neutral-200 rounded-sm overflow-x-auto shadow-xs">
                <table className="w-full text-left text-sm">
                    <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-500 uppercase tracking-wider text-[11px] font-medium font-sans">
                        <tr>
                            <th className="p-4">Artwork</th>
                            <th className="p-4">Type</th>
                            <th className="p-4">Medium</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Price</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-200">
                        {filteredArtworks.map((art) => (
                            <tr key={art.id} className="hover:bg-neutral-50/50 transition-colors">
                                <td className="p-4 font-medium font-serif text-base text-neutral-900 flex items-center gap-2">
                                    {art.title}
                                    {art.isFeatured && (
                                        <span className="px-2 py-0.5 text-[9px] font-sans uppercase tracking-widest font-bold bg-neutral-900 text-white rounded-xs">
                                            FEATURED
                                        </span>
                                    )}
                                </td>
                                <td className="p-4 text-neutral-600 text-xs font-sans uppercase tracking-widest">{art.type}</td>
                                <td className="p-4 text-neutral-600 text-xs font-sans">{art.medium}</td>
                                <td className="p-4">
                                    <span className={`px-2.5 py-1 text-[10px] font-sans uppercase tracking-widest font-semibold rounded-sm border ${
                                        art.status === 'Available' ? 'bg-emerald-50 text-emerald-800 border-emerald-200' :
                                        art.status === 'Sold' ? 'bg-neutral-100 text-neutral-500 border-neutral-200' : 'bg-amber-50 text-amber-800 border-amber-200'
                                    }`}>
                                        {art.status}
                                    </span>
                                </td>
                                <td className="p-4 font-serif text-base font-semibold">{art.price > 0 ? art.currency + art.price.toLocaleString() : 'Inquire'}</td>
                                <td className="p-4 text-right space-x-3">
                                    <Link href={`/admin/artwork/${art.id}`} className="text-xs uppercase tracking-wider font-semibold text-neutral-700 hover:text-neutral-900 underline underline-offset-4">
                                        Edit
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={() => handleDelete(art.id)}
                                        disabled={deleting === art.id}
                                        className="text-xs uppercase tracking-wider font-semibold text-red-600 hover:text-red-800 disabled:opacity-50"
                                    >
                                        {deleting === art.id ? "Deleting..." : "Delete"}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile Card List View (Visible on mobile screens) */}
            <div className="md:hidden space-y-3">
                {filteredArtworks.map((art) => (
                    <div key={art.id} className="bg-white border border-neutral-200 p-4 rounded-sm shadow-xs space-y-3">
                        <div className="flex justify-between items-start gap-3">
                            <div>
                                <h3 className="font-serif text-lg font-bold text-neutral-900 flex items-center gap-2">
                                    {art.title}
                                    {art.isFeatured && (
                                        <span className="px-1.5 py-0.5 text-[8px] font-sans uppercase tracking-widest font-bold bg-neutral-900 text-white rounded-xs">
                                            FEATURED
                                        </span>
                                    )}
                                </h3>
                                <p className="text-xs text-neutral-500 font-sans">{art.medium} • {art.type}</p>
                            </div>
                            <span className={`px-2 py-0.5 text-[9px] font-sans uppercase tracking-widest font-semibold rounded-sm border ${
                                art.status === 'Available' ? 'bg-emerald-50 text-emerald-800 border-emerald-200' :
                                art.status === 'Sold' ? 'bg-neutral-100 text-neutral-500 border-neutral-200' : 'bg-amber-50 text-amber-800 border-amber-200'
                            }`}>
                                {art.status}
                            </span>
                        </div>

                        <div className="flex justify-between items-center pt-2 border-t border-neutral-100">
                            <span className="font-serif font-bold text-neutral-900 text-base">
                                {art.price > 0 ? art.currency + art.price.toLocaleString() : 'Inquire'}
                            </span>
                            <div className="flex gap-3">
                                <Link
                                    href={`/admin/artwork/${art.id}`}
                                    className="px-3 py-1.5 bg-neutral-100 text-neutral-800 text-xs font-sans uppercase tracking-wider font-semibold rounded-sm hover:bg-neutral-200 transition-colors"
                                >
                                    Edit
                                </Link>
                                <button
                                    type="button"
                                    onClick={() => handleDelete(art.id)}
                                    disabled={deleting === art.id}
                                    className="px-3 py-1.5 bg-red-50 text-red-700 border border-red-200 text-xs font-sans uppercase tracking-wider font-semibold rounded-sm hover:bg-red-100 transition-colors disabled:opacity-50"
                                >
                                    {deleting === art.id ? "..." : "Delete"}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {artworks.length === 0 && (
                <div className="p-12 text-center bg-white border border-neutral-200 text-neutral-400 font-sans text-xs uppercase tracking-widest">
                    No artworks found in your database. Click &quot;+ Add New Artwork&quot; above.
                </div>
            )}

            {artworks.length > 0 && filteredArtworks.length === 0 && (
                <div className="p-12 text-center bg-white border border-neutral-200 space-y-3">
                    <p className="text-neutral-500 font-sans text-xs uppercase tracking-widest">
                        No artworks found matching &quot;{searchQuery || statusFilter}&quot;.
                    </p>
                    <button
                        type="button"
                        onClick={() => { setSearchQuery(""); setStatusFilter("All"); }}
                        className="px-4 py-2 border border-neutral-900 text-xs uppercase tracking-wider font-semibold hover:bg-neutral-900 hover:text-white transition-colors"
                    >
                        Reset Search Filters
                    </button>
                </div>
            )}
        </div>
    );
}
