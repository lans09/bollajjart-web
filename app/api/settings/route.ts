
import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getSiteSettings, updateSiteSettings } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth';

export async function GET() {
    const settings = await getSiteSettings();
    return NextResponse.json(settings);
}

export async function PUT(request: Request) {
    if (!(await isAuthenticated())) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    try {
        const body = await request.json();
        const settings = await updateSiteSettings(body);
        revalidatePath('/', 'layout');
        revalidatePath('/about');
        revalidatePath('/admin/settings');
        revalidatePath('/admin/dashboard');
        revalidatePath('/admin/artwork/new');
        return NextResponse.json(settings);
    } catch (error: any) {
        console.error("Failed to update settings:", error);
        return NextResponse.json({ error: error?.message || 'Failed to update settings' }, { status: 500 });
    }
}
