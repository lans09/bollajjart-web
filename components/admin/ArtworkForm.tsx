"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Artwork } from "@/types/artwork";

interface ArtworkFormProps {
    initialData?: Artwork;
}

export function ArtworkForm({ initialData }: ArtworkFormProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState<Partial<Artwork>>(
        initialData || {
            title: "",
            price: 0,
            currency: "£",
            medium: "",
            type: "Physical",
            status: "Available",
            image: "",
            tags: [],
        }
    );

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: name === "price" ? Number(value) : value,
        }));
    };

    const handleTagsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const tags = e.target.value.split(",").map((tag) => tag.trim());
        setFormData((prev) => ({ ...prev, tags }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const url = initialData
                ? `/api/artworks/${initialData.id}`
                : "/api/artworks";

            const method = initialData ? "PUT" : "POST";

            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (!res.ok) throw new Error("Failed to save");

            router.push("/admin/dashboard");
            router.refresh();
        } catch (error) {
            console.error(error);
            alert("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-8 bg-white p-8 border border-charcoal/10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Title</label>
                        <input
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            className="w-full h-10 px-3 border border-charcoal/20"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Price</label>
                            <input
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                className="w-full h-10 px-3 border border-charcoal/20"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Currency</label>
                            <select
                                name="currency"
                                value={formData.currency}
                                onChange={handleChange}
                                className="w-full h-10 px-3 border border-charcoal/20 bg-transparent"
                            >
                                <option value="£">£ (GBP)</option>
                                <option value="$">$ (USD)</option>
                                <option value="€">€ (EUR)</option>
                                <option value="₦">₦ (NGN)</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Medium</label>
                        <input
                            name="medium"
                            value={formData.medium}
                            onChange={handleChange}
                            className="w-full h-10 px-3 border border-charcoal/20"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Type</label>
                            <select
                                name="type"
                                value={formData.type}
                                onChange={handleChange}
                                className="w-full h-10 px-3 border border-charcoal/20 bg-transparent"
                            >
                                <option value="Physical">Physical</option>
                                <option value="Digital">Digital</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Status</label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="w-full h-10 px-3 border border-charcoal/20 bg-transparent"
                            >
                                <option value="Available">Available</option>
                                <option value="Sold">Sold</option>
                                <option value="Reserved">Reserved</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Dimensions / Size</label>
                        <input
                            name="dimensions"
                            value={formData.dimensions || ""}
                            onChange={handleChange}
                            className="w-full h-10 px-3 border border-charcoal/20"
                            placeholder="e.g. 24x36 inches"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Tags (comma separated)</label>
                        <input
                            name="tags"
                            value={formData.tags?.join(", ")}
                            onChange={handleTagsChange}
                            className="w-full h-10 px-3 border border-charcoal/20"
                            placeholder="abstract, nature, dark"
                        />
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Image URL</label>
                        <input
                            name="image"
                            value={formData.image}
                            onChange={handleChange}
                            className="w-full h-10 px-3 border border-charcoal/20"
                            placeholder="/images/example.jpg or https://..."
                            required
                        />
                        <p className="text-xs text-charcoal/50">
                            For this prototype, please manually place images in `public/images` and reference them here, or use an external URL.
                        </p>
                    </div>

                    <div className="mt-4 border border-dashed border-charcoal/20 bg-gray-50 aspect-square flex items-center justify-center relative overflow-hidden">
                        {formData.image ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                                src={formData.image}
                                alt="Preview"
                                className="w-full h-full object-contain"
                                onError={(e) => {
                                    (e.target as HTMLImageElement).src = ""
                                    // Could handle error state visually
                                }}
                            />
                        ) : (
                            <span className="text-charcoal/30">Image Preview</span>
                        )}
                    </div>
                </div>
            </div>

            <div className="flex justify-end gap-4 pt-4 border-t border-charcoal/10">
                <Button
                    type="button"
                    variant="ghost"
                    onClick={() => router.back()}
                    disabled={loading}
                >
                    Cancel
                </Button>
                <Button
                    type="submit"
                    disabled={loading}
                    className="w-32"
                >
                    {loading ? "Saving..." : "Save Artwork"}
                </Button>
            </div>
        </form>
    );
}
