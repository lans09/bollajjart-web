"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Artwork } from "@/types/artwork";

export function ArtworkTable({ initialArtworks }: { initialArtworks: Artwork[] }) {
    const router = useRouter();
    const [deleting, setDeleting] = useState<string | null>(null);

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this artwork?")) return;

        setDeleting(id);
        try {
            const res = await fetch(`/api/artworks/${id}`, { method: "DELETE" });
            if (!res.ok) throw new Error("Failed to delete");

            router.refresh();
        } catch {
            alert("Error deleting artwork");
        } finally {
            setDeleting(null);
        }
    };

    return (
        <div className="bg-white border border-charcoal/10 rounded-sm overflow-hidden shadow-sm">
            <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 border-b border-charcoal/10 text-charcoal/60 uppercase tracking-wider text-xs font-medium">
                    <tr>
                        <th className="p-4">Artwork</th>
                        <th className="p-4">Type</th>
                        <th className="p-4">Status</th>
                        <th className="p-4">Price</th>
                        <th className="p-4 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-charcoal/5">
                    {initialArtworks.map((art) => (
                        <tr key={art.id} className="hover:bg-gray-50/50">
                            <td className="p-4 font-medium">{art.title}</td>
                            <td className="p-4 text-charcoal/60">{art.type}</td>
                            <td className="p-4">
                                <span className={`px-2 py-1 rounded-full text-xs border ${art.status === 'Available' ? 'bg-green-50 text-green-700 border-green-200' :
                                    art.status === 'Sold' ? 'bg-gray-100 text-gray-500 border-gray-200' : 'bg-yellow-50 text-yellow-700 border-yellow-200'
                                    }`}>
                                    {art.status}
                                </span>
                            </td>
                            <td className="p-4 font-mono">{art.price > 0 ? art.currency + art.price : 'Inquire'}</td>
                            <td className="p-4 text-right space-x-2">
                                <Link href={`/admin/artwork/${art.id}`} className="text-charcoal/60 hover:text-accent underline underline-offset-2">
                                    Edit
                                </Link>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleDelete(art.id)}
                                    disabled={deleting === art.id}
                                    className="text-red-500 hover:bg-red-50 h-8 px-2"
                                >
                                    {deleting === art.id ? "..." : "Delete"}
                                </Button>
                            </td>
                        </tr>
                    ))}
                    {initialArtworks.length === 0 && (
                        <tr>
                            <td colSpan={5} className="p-8 text-center text-charcoal/40">
                                No artworks found. Start by adding one.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
