
import { NextResponse } from 'next/server';
import { getSiteSettings, updateSiteSettings } from '@/lib/db';

export async function GET() {
    const settings = await getSiteSettings();
    return NextResponse.json(settings);
}

export async function PUT(request: Request) {
    try {
        const body = await request.json();
        const settings = await updateSiteSettings(body);
        return NextResponse.json(settings);
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: 'Failed to update settings' }, { status: 500 });
    }
}
