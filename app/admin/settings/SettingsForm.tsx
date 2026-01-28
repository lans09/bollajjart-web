
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";

interface SettingsFormProps {
    initialSettings: any;
}

export function SettingsForm({ initialSettings }: SettingsFormProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        heroImage: initialSettings?.heroImage || "/images/hero_bg_2.jpg",
        heroHeadline: initialSettings?.heroHeadline || "Curated Artistic Expression",
        heroSubtext: initialSettings?.heroSubtext || "Art is not what you see, but what you make others see."
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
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

            if (!res.ok) throw new Error("Failed to save settings");

            router.refresh();
            alert("Settings saved successfully!");
        } catch (error) {
            console.error(error);
            alert("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
                <label className="text-sm font-medium">Hero Image URL</label>
                <input
                    name="heroImage"
                    value={formData.heroImage}
                    onChange={handleChange}
                    className="w-full h-10 px-3 border border-charcoal/20"
                    placeholder="/images/hero_bg_2.jpg"
                />
            </div>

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

            <Button type="submit" disabled={loading}>
                {loading ? "Saving..." : "Update Hero Section"}
            </Button>
        </form>
    );
}
