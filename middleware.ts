import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    const path = request.nextUrl.pathname;

    if (path.startsWith('/admin')) {
        const isLoginPage = path === '/admin/login';
        const token = request.cookies.get('admin_token')?.value;

        if (!token && !isLoginPage) {
            return NextResponse.redirect(new URL('/admin/login', request.url));
        }

        if (token && isLoginPage) {
            return NextResponse.redirect(new URL('/admin/dashboard', request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: '/admin/:path*',
};
