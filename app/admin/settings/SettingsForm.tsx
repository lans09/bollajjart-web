
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";
import { ImageUploader } from "@/components/admin/ImageUploader";

interface SettingsFormProps {
    initialSettings: any;
}

export function SettingsForm({ initialSettings }: SettingsFormProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        heroImage: initialSettings?.heroImage || "/images/hero_bg_2.jpg",
        heroHeadline: initialSettings?.heroHeadline || "Curated Artistic Expression",
        heroSubtext: initialSettings?.heroSubtext || "Art is not what you see, but what you make others see.",
        whatsappNumber: initialSettings?.whatsappNumber || "447000000000",
        contactEmail: initialSettings?.contactEmail || "contact@bollajjartistry.com",
        categories: (initialSettings?.categories && initialSettings.categories.length > 0)
            ? initialSettings.categories
            : ["Physical", "Fine Art Print", "Originals"]
    });

    const [newCategory, setNewCategory] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleAddCategory = () => {
        const trimmed = newCategory.trim();
        if (!trimmed) return;
        if (formData.categories.map((c: string) => c.toLowerCase()).includes(trimmed.toLowerCase())) {
            alert("Category already exists.");
            return;
        }
        setFormData((prev) => ({ ...prev, categories: [...prev.categories, trimmed] }));
        setNewCategory("");
    };

    const handleRemoveCategory = (index: number) => {
        setFormData((prev) => ({
            ...prev,
            categories: prev.categories.filter((_: string, i: number) => i !== index)
        }));
    };

    const handleEditCategory = (index: number, value: string) => {
        setFormData((prev) => {
            const updated = [...prev.categories];
            updated[index] = value;
            return { ...prev, categories: updated };
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch("/api/settings", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (res.status === 401) {
                alert("Your session expired. Please log in again.");
                router.push("/admin/login");
                return;
            }

            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                throw new Error(data.error || "Failed to save settings");
            }

            router.refresh();
            alert("Settings and Categories saved successfully!");
        } catch (error: any) {
            console.error("Settings save error:", error);
            alert(error?.message || "Something went wrong saving settings.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            <ImageUploader
                label="Homepage Hero Background Image"
                value={formData.heroImage}
                onChange={(url) => setFormData((prev) => ({ ...prev, heroImage: url }))}
            />

            <div className="space-y-2">
                <label className="text-sm font-medium">Hero Headline</label>
                <input
                    name="heroHeadline"
                    value={formData.heroHeadline}
                    onChange={handleChange}
                    className="w-full h-10 px-3 border border-charcoal/20"
                />
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium">Hero Subtext</label>
                <textarea
                    name="heroSubtext"
                    value={formData.heroSubtext}
                    onChange={handleChange}
                    className="w-full h-24 px-3 py-2 border border-charcoal/20 resize-none"
                />
            </div>

            {/* Dynamic Gallery Filter Management */}
            <div className="border-t border-charcoal/10 pt-6 space-y-4">
                <div>
                    <h3 className="font-medium text-base text-neutral-900">Homepage Gallery Category Filters</h3>
                    <p className="text-xs text-neutral-500">
                        Add, edit, or delete categories. These filter options appear directly on the main homepage portfolio.
                    </p>
                </div>

                <div className="flex gap-2">
                    <input
                        type="text"
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value)}
                        placeholder="New category name (e.g. Sculpture, Limited Edition...)"
                        className="flex-1 h-10 px-3 border border-charcoal/20 text-sm font-sans"
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                e.preventDefault();
                                handleAddCategory();
                            }
                        }}
                    />
                    <button
                        type="button"
                        onClick={handleAddCategory}
                        className="px-4 py-2 bg-neutral-900 text-white text-xs uppercase tracking-wider font-semibold hover:bg-black transition-colors"
                    >
                        + Add Filter
                    </button>
                </div>

                <div className="space-y-2 pt-2">
                    {formData.categories.map((cat: string, index: number) => (
                        <div key={index} className="flex items-center gap-3 bg-neutral-50 p-2.5 border border-neutral-200">
                            <span className="text-xs text-neutral-400 font-mono w-6 text-center">{index + 1}</span>
                            <input
                                type="text"
                                value={cat}
                                onChange={(e) => handleEditCategory(index, e.target.value)}
                                className="flex-1 h-9 px-3 border border-neutral-300 bg-white text-xs font-sans font-medium focus:border-neutral-900"
                            />
                            <button
                                type="button"
                                onClick={() => handleRemoveCategory(index)}
                                className="px-3 py-1.5 text-xs text-red-600 hover:text-red-800 font-semibold uppercase tracking-wider"
                            >
                                Remove
                            </button>
                        </div>
                    ))}
                    {formData.categories.length === 0 && (
                        <p className="text-xs text-neutral-400 italic">No categories defined. Add one above.</p>
                    )}
                </div>
            </div>

            <div className="border-t border-charcoal/10 pt-6 space-y-6">
                <h3 className="font-medium text-base">Studio Contact Information</h3>

                <div className="space-y-2">
                    <label className="text-sm font-medium">Studio WhatsApp Number (International format without +)</label>
                    <input
                        name="whatsappNumber"
                        value={formData.whatsappNumber}
                        onChange={handleChange}
                        className="w-full h-10 px-3 border border-charcoal/20"
                        placeholder="447000000000"
                    />
                    <p className="text-xs text-charcoal/50">Used for direct buyer WhatsApp inquiry links on artwork pages.</p>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium">Contact Email</label>
                    <input
                        type="email"
                        name="contactEmail"
                        value={formData.contactEmail}
                        onChange={handleChange}
                        className="w-full h-10 px-3 border border-charcoal/20"
                        placeholder="contact@bollajjartistry.com"
                    />
                </div>
            </div>

            <Button type="submit" disabled={loading}>
                {loading ? "Saving..." : "Save Settings"}
            </Button>
        </form>
    );
}
