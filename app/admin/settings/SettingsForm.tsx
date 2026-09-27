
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
        contactEmail: initialSettings?.contactEmail || "contact@bollajjartistry.com"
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
