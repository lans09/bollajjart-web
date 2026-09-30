import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { updateArtwork, deleteArtwork, getArtworkById } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth';
import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';

type Params = Promise<{ id: string }>;

export async function PUT(request: Request, props: { params: Params }) {
    if (!(await isAuthenticated())) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const params = await props.params;
    try {
        const body = await request.json();
        const updated = await updateArtwork(params.id, body);
        revalidatePath('/', 'layout');
        revalidatePath('/admin/dashboard');
        revalidatePath('/admin');
        revalidatePath(`/artwork/${params.id}`);
        return NextResponse.json(updated);
    } catch (error: any) {
        console.error(`Failed to update artwork ${params.id}:`, error);
        return NextResponse.json({ error: error?.message || 'Failed to update artwork' }, { status: 500 });
    }
}

export async function DELETE(request: Request, props: { params: Params }) {
    if (!(await isAuthenticated())) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const params = await props.params;
    try {
        // Retrieve artwork first to check for associated image file
        const artwork = await getArtworkById(params.id);

        if (artwork?.image) {
            try {
                // If Supabase storage image
                if (artwork.image.includes('/storage/v1/object/public/artworks/')) {
                    const relativePath = artwork.image.split('/storage/v1/object/public/artworks/')[1];
                    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
                    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

                    if (relativePath && supabaseUrl && supabaseKey) {
                        const supabase = createClient(supabaseUrl, supabaseKey);
                        await supabase.storage.from('artworks').remove([decodeURIComponent(relativePath)]);
                    }
                } else if (artwork.image.startsWith('/uploads/')) {
                    // If local upload file
                    const localPath = path.join(process.cwd(), 'public', artwork.image);
                    if (fs.existsSync(localPath)) {
                        fs.unlinkSync(localPath);
                    }
                }
            } catch (storageErr) {
                console.warn('Storage cleanup warning (continuing with DB deletion):', storageErr);
            }
        }

        await deleteArtwork(params.id);
        revalidatePath('/', 'layout');
        revalidatePath('/admin/dashboard');
        revalidatePath('/admin');
        return NextResponse.json({ success: true });
    } catch (error: any) {
        console.error(`Failed to delete artwork ${params.id}:`, error);
        return NextResponse.json({ error: error?.message || 'Failed to delete artwork' }, { status: 500 });
    }
}
