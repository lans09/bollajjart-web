import { NextResponse } from 'next/server';
import { getAdminCredentials } from '@/lib/auth';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { email, password } = body;
        const validCredentials = getAdminCredentials();

        if (email === validCredentials.email && password === validCredentials.password) {
            const response = NextResponse.json({ success: true });

            // Set secure admin token cookie
            response.cookies.set('admin_token', 'valid-token-hash', {
                httpOnly: true,
                path: '/',
                maxAge: 60 * 60 * 24 * 7, // 1 week
                sameSite: 'lax',
                secure: process.env.NODE_ENV === 'production',
            });

            return response;
        }

        return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    } catch (error) {
        console.error("Login error:", error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
