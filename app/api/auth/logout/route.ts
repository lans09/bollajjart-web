import { NextResponse } from 'next/server';

export async function POST() {
    const response = NextResponse.json({ success: true });
    
    // Clear admin_token cookie
    response.cookies.set('admin_token', '', {
        httpOnly: true,
        path: '/',
        maxAge: 0, // Immediately expire
        sameSite: 'strict',
    });

    return response;
}
