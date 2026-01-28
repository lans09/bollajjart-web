import { NextResponse } from 'next/server';
import { updateArtwork, deleteArtwork } from '@/lib/db';

type Params = Promise<{ id: string }>;

export async function PUT(request: Request, props: { params: Params }) {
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
    const params = await props.params;
    try {
        await deleteArtwork(params.id);
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to delete artwork' }, { status: 500 });
    }
}
