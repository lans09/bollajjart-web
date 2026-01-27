import { NextResponse } from 'next/server';
import { getArtworks, saveArtworks } from '@/lib/db';

type Params = Promise<{ id: string }>;

export async function PUT(request: Request, props: { params: Params }) {
    const params = await props.params;
    try {
        const body = await request.json();
        const artworks = await getArtworks();
        const index = artworks.findIndex((a) => a.id === params.id);

        if (index === -1) {
            return NextResponse.json({ error: 'Artwork not found' }, { status: 404 });
        }

        artworks[index] = { ...artworks[index], ...body, updatedAt: new Date().toISOString() };
        await saveArtworks(artworks);

        return NextResponse.json(artworks[index]);
    } catch {
        return NextResponse.json({ error: 'Failed to update artwork' }, { status: 500 });
    }
}

export async function DELETE(request: Request, props: { params: Params }) {
    const params = await props.params;
    try {
        const artworks = await getArtworks();
        const newArtworks = artworks.filter((a) => a.id !== params.id);

        await saveArtworks(newArtworks);

        return NextResponse.json({ success: true });
    } catch {
        return NextResponse.json({ error: 'Failed to delete artwork' }, { status: 500 });
    }
}
