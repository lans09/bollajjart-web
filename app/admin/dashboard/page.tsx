import { Button } from "@/components/ui/Button";
import { getArtworks } from "@/lib/db";
import { ArtworkTable } from "@/components/admin/ArtworkTable";

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
    const artworks = await getArtworks();

    const totalArtworks = artworks.length;
    const availableCount = artworks.filter(a => a.status === 'Available').length;
    const soldCount = artworks.filter(a => a.status === 'Sold').length;
    const totalValuation = artworks.reduce((acc, a) => acc + (a.price || 0), 0);

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-serif font-semibold">Studio Dashboard</h1>
                    <p className="text-sm text-charcoal/50">Manage your collection, update artwork status, and edit site content.</p>
                </div>
                <Button as="a" href="/admin/artwork/new">
                    + Add New Artwork
                </Button>
            </div>

            {/* Metrics Overview Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-5 border border-charcoal/10 shadow-sm space-y-1">
                    <span className="text-xs uppercase tracking-wider text-charcoal/50">Total Works</span>
                    <p className="text-3xl font-serif font-bold text-charcoal">{totalArtworks}</p>
                </div>
                <div className="bg-white p-5 border border-charcoal/10 shadow-sm space-y-1">
                    <span className="text-xs uppercase tracking-wider text-charcoal/50">Available</span>
                    <p className="text-3xl font-serif font-bold text-emerald-600">{availableCount}</p>
                </div>
                <div className="bg-white p-5 border border-charcoal/10 shadow-sm space-y-1">
                    <span className="text-xs uppercase tracking-wider text-charcoal/50">Sold</span>
                    <p className="text-3xl font-serif font-bold text-charcoal/60">{soldCount}</p>
                </div>
                <div className="bg-white p-5 border border-charcoal/10 shadow-sm space-y-1">
                    <span className="text-xs uppercase tracking-wider text-charcoal/50">Portfolio Value</span>
                    <p className="text-3xl font-serif font-bold text-charcoal">£{totalValuation.toLocaleString()}</p>
                </div>
            </div>

            <div className="space-y-4">
                <h2 className="text-lg font-serif">All Artworks</h2>
                <ArtworkTable initialArtworks={artworks} />
            </div>
        </div>
    );
}
