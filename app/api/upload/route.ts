import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { isAuthenticated } from '@/lib/auth';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
    if (!(await isAuthenticated())) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const formData = await request.formData();
        const file = formData.get('file') as File | null;

        if (!file) {
            return NextResponse.json({ error: 'No file provided' }, { status: 400 });
        }

        const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif'];
        if (!ALLOWED_TYPES.includes(file.type)) {
            return NextResponse.json({
                error: 'Invalid file type. Please upload a valid image file (JPEG, PNG, WebP, AVIF, GIF).'
            }, { status: 400 });
        }

        const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10MB
        if (file.size > MAX_SIZE_BYTES) {
            return NextResponse.json({
                error: 'File size exceeds 10MB limit. Please upload a smaller image.'
            }, { status: 400 });
        }

        const buffer = Buffer.from(await file.arrayBuffer());
        const timestamp = Date.now();
        const sanitizeFilename = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
        const fileName = `${timestamp}_${sanitizeFilename}`;

        const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
        const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

        // If Supabase Storage is configured, upload to Supabase bucket 'artworks'
        if (supabaseUrl && supabaseKey) {
            const supabase = createClient(supabaseUrl, supabaseKey);
            const bucketName = 'artworks';

            const { data, error } = await supabase.storage
                .from(bucketName)
                .upload(`uploads/${fileName}`, buffer, {
                    contentType: file.type,
                    upsert: true,
                });

            if (error) {
                console.error('Supabase upload error:', error);
                throw error;
            }

            const { data: publicUrlData } = supabase.storage
                .from(bucketName)
                .getPublicUrl(`uploads/${fileName}`);

            return NextResponse.json({ url: publicUrlData.publicUrl, provider: 'supabase' });
        }

        // Fallback for local development if Supabase keys aren't set yet: save to public/uploads/
        const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
        if (!fs.existsSync(uploadsDir)) {
            fs.mkdirSync(uploadsDir, { recursive: true });
        }

        const filePath = path.join(uploadsDir, fileName);
        fs.writeFileSync(filePath, buffer);
        const localUrl = `/uploads/${fileName}`;

        return NextResponse.json({ url: localUrl, provider: 'local' });
    } catch (error: any) {
        console.error('Upload handler error:', error);
        return NextResponse.json({ error: error.message || 'Failed to upload image' }, { status: 500 });
    }
}
