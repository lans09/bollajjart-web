import { ArtworkForm } from "@/components/admin/ArtworkForm";

export default function NewArtworkPage() {
    return (
        <div className="space-y-8">
            <h1 className="text-2xl font-serif">Add New Artwork</h1>
            <ArtworkForm />
        </div>
    );
}
