import { notFound } from "next/navigation";
import { ArtworkForm } from "@/components/admin/ArtworkForm";
import { getArtworkById, getSiteSettings } from "@/lib/db";

// This is correct even for Next.js 15
type Params = Promise<{ id: string }>;

export const dynamic = 'force-dynamic';

export default async function EditArtworkPage(props: { params: Params }) {
    const params = await props.params;
    const [artwork, settings] = await Promise.all([
        getArtworkById(params.id),
        getSiteSettings()
    ]);

    if (!artwork) {
        notFound();
    }

    return (
        <div className="space-y-8">
            <h1 className="text-2xl font-serif">Edit Artwork: {artwork.title}</h1>
            <ArtworkForm initialData={artwork} availableCategories={settings.categories} />
        </div>
    );
}
