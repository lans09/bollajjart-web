import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getArtworks, createArtwork } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth';

export async function GET() {
    const artworks = await getArtworks();
    return NextResponse.json(artworks);
}

export async function POST(request: Request) {
    if (!(await isAuthenticated())) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    try {
        const body = await request.json();
        const newArtwork = await createArtwork(body);
        revalidatePath('/', 'layout');
        revalidatePath('/admin/dashboard');
        revalidatePath('/admin');
        return NextResponse.json(newArtwork);
    } catch (error: any) {
        console.error("Failed to create artwork:", error);
        return NextResponse.json({ error: error?.message || 'Failed to create artwork' }, { status: 500 });
    }
}
