import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { email, password } = body;

        // Secure credentials check (Move to Env in prod)
        if (email === 'admin@bollajjartistry.com' && password === 'admin123') {
            const response = NextResponse.json({ success: true });

            // Set simple cookie
            response.cookies.set('admin_token', 'valid-token-hash', {
                httpOnly: true,
                path: '/',
                maxAge: 60 * 60 * 24 * 7, // 1 week
                sameSite: 'strict',
            });

            return response;
        }

        return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    } catch (error) {
        console.error("Login error:", error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
