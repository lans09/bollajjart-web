import { cookies } from 'next/headers';

const ADMIN_TOKEN = 'valid-token-hash';

export async function isAuthenticated(): Promise<boolean> {
    const cookieStore = await cookies();
    const token = cookieStore.get('admin_token')?.value;
    return token === ADMIN_TOKEN;
}

export function getAdminCredentials() {
    return {
        email: process.env.ADMIN_EMAIL || 'admin@bollajjartistry.com',
        password: process.env.ADMIN_PASSWORD || 'admin123',
    };
}
