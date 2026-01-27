import { Button } from "@/components/ui/Button";
import { getArtworks } from "@/lib/db";
import { ArtworkTable } from "@/components/admin/ArtworkTable";

export default async function AdminDashboard() {
    const artworks = await getArtworks();

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-serif">Artwork Management</h1>
                <Button as="a" href="/admin/artwork/new">
                    + Add New Artwork
                </Button>
            </div>

            <ArtworkTable initialArtworks={artworks} />
        </div>
    );
}
