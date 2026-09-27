"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Artwork } from "@/types/artwork";
import { ImageUploader } from "./ImageUploader";

interface ArtworkFormProps {
    initialData?: Artwork;
    availableCategories?: string[];
}

export function ArtworkForm({ initialData, availableCategories }: ArtworkFormProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const categories = availableCategories && availableCategories.length > 0
        ? availableCategories
        : ["Physical", "Fine Art Print", "Originals"];

    const initialType = initialData?.type === "Digital" ? "Fine Art Print" : (initialData?.type || categories[0]);

    const [formData, setFormData] = useState<Partial<Artwork>>(
        initialData ? { ...initialData, type: initialType } : {
            title: "",
            price: 0,
            currency: "£",
            medium: "",
            type: categories[0] || "Physical",
            status: "Available",
            image: "",
            tags: [],
            isFeatured: false,
        }
    );

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target as HTMLInputElement;
        const checked = (e.target as HTMLInputElement).checked;

        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : name === "price" ? Number(value) : value,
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
            const sanitizedData = {
                ...formData,
                title: formData.title?.trim() || "Untitled",
                price: typeof formData.price === "number" && !isNaN(formData.price) ? formData.price : 0,
                currency: formData.currency || "£",
                medium: formData.medium?.trim() || "Mixed Media",
                type: formData.type || categories[0] || "Physical",
                status: formData.status || "Available",
                image: formData.image || "",
                tags: Array.isArray(formData.tags) ? formData.tags.filter(t => t && t.trim().length > 0) : [],
                isFeatured: !!formData.isFeatured,
            };

            const url = initialData
                ? `/api/artworks/${initialData.id}`
                : "/api/artworks";

            const method = initialData ? "PUT" : "POST";

            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(sanitizedData),
            });

            const data = await res.json();

            if (!res.ok) {
                if (res.status === 401) {
                    alert("Your admin session expired. Please log in again.");
                    router.push("/admin/login");
                    return;
                }
                throw new Error(data.error || "Failed to save artwork.");
            }

            router.push("/admin/dashboard");
            router.refresh();
        } catch (error: any) {
            console.error("Save error:", error);
            alert(error.message || "Failed to save artwork. Please check all fields.");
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
                            <label className="text-sm font-medium">Category / Filter</label>
                            <select
                                name="type"
                                value={formData.type}
                                onChange={handleChange}
                                className="w-full h-10 px-3 border border-charcoal/20 bg-transparent"
                            >
                                {categories.map((cat) => (
                                    <option key={cat} value={cat}>
                                        {cat}
                                    </option>
                                ))}
                                {!categories.includes(formData.type || "") && formData.type && (
                                    <option value={formData.type}>{formData.type}</option>
                                )}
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

                    <div className="pt-2">
                        <label className="flex items-center gap-3 cursor-pointer p-3 bg-neutral-50 border border-neutral-200 rounded-sm">
                            <input
                                type="checkbox"
                                name="isFeatured"
                                checked={!!formData.isFeatured}
                                onChange={handleChange}
                                className="w-4 h-4 text-neutral-900 border-neutral-300 rounded focus:ring-neutral-900"
                            />
                            <span className="text-xs uppercase tracking-wider font-semibold text-neutral-900">
                                Mark as Featured Acquisition on Homepage Spotlight
                            </span>
                        </label>
                    </div>
                </div>

                <div className="space-y-4">
                    <ImageUploader
                        label="Artwork Image"
                        value={formData.image || ""}
                        onChange={(url) => setFormData((prev) => ({ ...prev, image: url }))}
                    />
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
