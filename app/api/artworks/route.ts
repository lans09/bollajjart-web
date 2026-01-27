import { NextResponse } from 'next/server';
import { getArtworks, saveArtworks } from '@/lib/db';
import { Artwork } from '@/types/artwork';

export async function GET() {
    const artworks = await getArtworks();
    return NextResponse.json(artworks);
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const artworks = await getArtworks();

        const newArtwork: Artwork = {
            id: crypto.randomUUID(),
            ...body,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        artworks.push(newArtwork);
        await saveArtworks(artworks);

        return NextResponse.json(newArtwork);
    } catch {
        return NextResponse.json({ error: 'Failed to create artwork' }, { status: 500 });
    }
}
