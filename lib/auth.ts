import { cookies } from 'next/headers';

export const ADMIN_COOKIE_NAME = 'admin_token';
export const ADMIN_TOKEN = process.env.ADMIN_TOKEN || 'bollajj-studio-auth-token-v1';

export async function isAuthenticated(): Promise<boolean> {
    const cookieStore = await cookies();
    const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    return token === ADMIN_TOKEN;
}

export function getAdminCredentials() {
    return {
        email: process.env.ADMIN_EMAIL || 'admin@bollajjartistry.com',
        password: process.env.ADMIN_PASSWORD || 'admin123',
    };
}
