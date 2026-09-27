import { NextResponse } from 'next/server';
import { updateArtwork, deleteArtwork } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth';

type Params = Promise<{ id: string }>;

export async function PUT(request: Request, props: { params: Params }) {
    if (!(await isAuthenticated())) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const params = await props.params;
    try {
        const body = await request.json();
        const updated = await updateArtwork(params.id, body);
        return NextResponse.json(updated);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update artwork' }, { status: 500 });
    }
}

export async function DELETE(request: Request, props: { params: Params }) {
    if (!(await isAuthenticated())) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const params = await props.params;
    try {
        await deleteArtwork(params.id);
        return NextResponse.json({ success: true });
    } catch (error: any) {
        console.error(`Failed to delete artwork ${params.id}:`, error);
        return NextResponse.json({ error: error?.message || 'Failed to delete artwork' }, { status: 500 });
    }
}
