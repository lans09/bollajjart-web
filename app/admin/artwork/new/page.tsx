import { ArtworkForm } from "@/components/admin/ArtworkForm";
import { getSiteSettings } from "@/lib/db";

export const dynamic = 'force-dynamic';

export default async function NewArtworkPage() {
    const settings = await getSiteSettings();
    return (
        <div className="space-y-8">
            <h1 className="text-2xl font-serif">Add New Artwork</h1>
            <ArtworkForm availableCategories={settings.categories} />
        </div>
    );
}
