
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";
import { ImageUploader } from "@/components/admin/ImageUploader";

interface SettingsFormProps {
    initialSettings: any;
}

const DEFAULT_STORIES: Record<string, string> = {
    "All": "A curated anthology of Bolaji's figurative and portrait studies, chronicling human resilience, expression, and the beauty found within everyday struggle.",
    "Physical": "Original tangible masterpieces crafted with raw charcoal, layered textures, and archival sealants for discerning collectors.",
    "Fine Art Print": "Museum-grade giclée reproductions on heavyweight archival cotton rag, capturing every delicate gradient and stroke.",
    "Originals": "One-of-a-kind studio originals documenting profound human expressions, societal struggles, and emotional resilience."
};

export function SettingsForm({ initialSettings }: SettingsFormProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    
    const initialCategories: string[] = (initialSettings?.categories && initialSettings.categories.length > 0)
        ? initialSettings.categories
        : ["Physical", "Fine Art Print", "Originals"];

    const initialStories: Record<string, string> = {
        ...DEFAULT_STORIES,
        ...(initialSettings?.categoryStories && typeof initialSettings.categoryStories === 'object' ? initialSettings.categoryStories : {})
    };

    const [formData, setFormData] = useState({
        heroImage: initialSettings?.heroImage || "/images/hero_bg_2.jpg",
        heroHeadline: initialSettings?.heroHeadline || "Curated Artistic Expression",
        heroSubtext: initialSettings?.heroSubtext || "Art is not what you see, but what you make others see.",
        whatsappNumber: initialSettings?.whatsappNumber || "447000000000",
        contactEmail: initialSettings?.contactEmail || "contact@bollajjartistry.com",
        categories: initialCategories,
        categoryStories: initialStories
    });

    const [newCategory, setNewCategory] = useState("");
    const [newCategoryStory, setNewCategoryStory] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleStoryChange = (categoryName: string, story: string) => {
        setFormData((prev) => ({
            ...prev,
            categoryStories: {
                ...prev.categoryStories,
                [categoryName]: story
            }
        }));
    };

    const handleAddCategory = () => {
        const trimmed = newCategory.trim();
        if (!trimmed) return;
        if (formData.categories.map((c: string) => c.toLowerCase()).includes(trimmed.toLowerCase())) {
            alert("Category already exists.");
            return;
        }
        setFormData((prev) => ({
            ...prev,
            categories: [...prev.categories, trimmed],
            categoryStories: {
                ...prev.categoryStories,
                [trimmed]: newCategoryStory.trim() || `Exploring Bolaji's series of ${trimmed.toLowerCase()} artworks, celebrating human stories and charcoal expressions.`
            }
        }));
        setNewCategory("");
        setNewCategoryStory("");
    };

    const handleRemoveCategory = (index: number) => {
        const categoryToRemove = formData.categories[index];
        if (!confirm(`Are you sure you want to remove the category "${categoryToRemove}"?`)) {
            return;
        }
        setFormData((prev) => {
            const updatedStories = { ...prev.categoryStories };
            delete updatedStories[categoryToRemove];
            return {
                ...prev,
                categories: prev.categories.filter((_: string, i: number) => i !== index),
                categoryStories: updatedStories
            };
        });
    };

    const handleEditCategory = (index: number, newName: string) => {
        const oldName = formData.categories[index];
        setFormData((prev) => {
            const updated = [...prev.categories];
            updated[index] = newName;
            const updatedStories = { ...prev.categoryStories };
            if (oldName !== newName && updatedStories[oldName] !== undefined) {
                updatedStories[newName] = updatedStories[oldName];
                delete updatedStories[oldName];
            }
            return {
                ...prev,
                categories: updated,
                categoryStories: updatedStories
            };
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
            alert("Settings, Categories & Stories saved successfully!");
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

            {/* Dynamic Gallery Filter Management & Stories */}
            <div className="border-t border-charcoal/10 pt-6 space-y-6">
                <div>
                    <h3 className="font-serif text-lg text-neutral-900 font-medium">
                        Homepage Gallery Categories & Stories
                    </h3>
                    <p className="text-xs text-neutral-500 mt-1">
                        Manage categories and their accompanying story / synopsis. These synopses appear directly underneath the category selector on the public portfolio.
                    </p>
                </div>

                {/* All Works Synopsis */}
                <div className="bg-neutral-50 p-4 border border-neutral-200 space-y-2">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-neutral-900 uppercase tracking-wider flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                            All Works (Default Portfolio Synopsis)
                        </span>
                        <span className="text-[10px] text-neutral-400 font-mono">Global Portfolio Intro</span>
                    </div>
                    <textarea
                        value={formData.categoryStories["All"] || ""}
                        onChange={(e) => handleStoryChange("All", e.target.value)}
                        placeholder="Story shown when viewing all works..."
                        rows={2}
                        className="w-full p-2.5 border border-neutral-300 bg-white text-xs font-sans focus:border-neutral-900 focus:outline-none resize-y"
                    />
                </div>

                {/* Add New Category Box */}
                <div className="bg-neutral-50/70 p-4 border border-neutral-200/80 space-y-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-neutral-800 block">
                        + Add New Category
                    </span>
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                        <input
                            type="text"
                            value={newCategory}
                            onChange={(e) => setNewCategory(e.target.value)}
                            placeholder="Category Name (e.g. Sculptural Studies, Miniatures...)"
                            className="md:col-span-4 h-10 px-3 border border-neutral-300 bg-white text-xs font-sans"
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    e.preventDefault();
                                    handleAddCategory();
                                }
                            }}
                        />
                        <input
                            type="text"
                            value={newCategoryStory}
                            onChange={(e) => setNewCategoryStory(e.target.value)}
                            placeholder="Optional short synopsis / story about this series..."
                            className="md:col-span-6 h-10 px-3 border border-neutral-300 bg-white text-xs font-sans"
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
                            className="md:col-span-2 h-10 px-4 bg-neutral-900 text-white text-xs uppercase tracking-wider font-semibold hover:bg-black transition-colors"
                        >
                            + Add Filter
                        </button>
                    </div>
                </div>

                {/* List of Active Categories with their Editable Stories */}
                <div className="space-y-4 pt-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-neutral-700 block">
                        Active Categories &amp; Synopses ({formData.categories.length})
                    </span>

                    {formData.categories.map((cat: string, index: number) => (
                        <div key={index} className="bg-white p-4 border border-neutral-200 shadow-xs space-y-3">
                            <div className="flex items-center gap-3">
                                <span className="text-xs text-neutral-400 font-mono w-6 text-center">{index + 1}</span>
                                <div className="flex-1">
                                    <label className="text-[10px] font-sans uppercase tracking-widest text-neutral-400 block mb-1">
                                        Category Filter Name
                                    </label>
                                    <input
                                        type="text"
                                        value={cat}
                                        onChange={(e) => handleEditCategory(index, e.target.value)}
                                        className="w-full h-9 px-3 border border-neutral-300 bg-neutral-50/50 text-xs font-sans font-medium focus:border-neutral-900 focus:bg-white"
                                    />
                                </div>
                                <div className="pt-4">
                                    <button
                                        type="button"
                                        onClick={() => handleRemoveCategory(index)}
                                        className="px-3 py-2 text-xs text-red-600 hover:text-red-800 font-semibold uppercase tracking-wider hover:bg-red-50 transition-colors"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>

                            <div className="pl-9 space-y-1">
                                <label className="text-[10px] font-sans uppercase tracking-widest text-neutral-500 block">
                                    Category Synopsis / Story (Displayed on Portfolio)
                                </label>
                                <textarea
                                    value={formData.categoryStories[cat] || ""}
                                    onChange={(e) => handleStoryChange(cat, e.target.value)}
                                    placeholder={`Write the story, artistic vision, or collectors' notes for "${cat}"...`}
                                    rows={2}
                                    className="w-full p-2.5 border border-neutral-300 bg-white text-xs font-sans focus:border-neutral-900 focus:outline-none resize-y leading-relaxed"
                                />
                            </div>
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
