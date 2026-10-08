import { PrismaClient } from "@prisma/client";
import { Artwork as PrismaArtwork } from "@prisma/client";
import { Artwork } from '@/types/artwork';
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";

// Prevent multiple instances in dev
const globalForPrisma = global as unknown as { prisma: PrismaClient };

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({
    connectionString,
    ssl: { rejectUnauthorized: false }
});
const adapter = new PrismaPg(pool);

export const prisma = globalForPrisma.prisma || new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export async function getArtworks(): Promise<Artwork[]> {
    try {
        const artworks = await prisma.artwork.findMany({
            orderBy: { createdAt: 'desc' }
        });
        return artworks as unknown as Artwork[]; // Cast to match existing type if strict
    } catch (error) {
        console.error("Failed to fetch artworks:", error);
        return [];
    }
}

export async function getArtworkById(id: string): Promise<Artwork | undefined> {
    try {
        const artwork = await prisma.artwork.findUnique({
            where: { id }
        });
        return artwork as unknown as Artwork || undefined;
    } catch (error) {
        console.error(`Failed to fetch artwork ${id}:`, error);
        return undefined;
    }
}

// Deprecated: API routes should use createArtwork/updateArtwork directly
export async function saveArtworks(artworks: Artwork[]): Promise<void> {
    console.warn("saveArtworks is deprecated with DB usage. Use specific create/update functions.");
}

export async function createArtwork(data: Omit<Artwork, 'id' | 'createdAt' | 'updatedAt'>) {
    if (data.isFeatured) {
        await prisma.artwork.updateMany({
            where: { isFeatured: true },
            data: { isFeatured: false },
        });
    }
    return await prisma.artwork.create({
        data: data as any
    });
}

export async function updateArtwork(id: string, data: Partial<Artwork>) {
    if (data.isFeatured) {
        await prisma.artwork.updateMany({
            where: { isFeatured: true, NOT: { id } },
            data: { isFeatured: false },
        });
    }
    return await prisma.artwork.update({
        where: { id },
        data: data as any
    });
}

export async function deleteArtwork(id: string) {
    try {
        return await prisma.artwork.deleteMany({
            where: { id }
        });
    } catch (error) {
        console.error(`Error deleting artwork ${id}:`, error);
        throw error;
    }
}

export const DEFAULT_CATEGORY_STORIES: Record<string, string> = {
    "All": "A curated anthology of Bolaji's figurative and portrait studies, chronicling human resilience, expression, and the beauty found within everyday struggle.",
    "Physical": "Original tangible masterpieces crafted with raw charcoal, layered textures, and archival sealants for discerning collectors.",
    "Fine Art Print": "Museum-grade giclée reproductions on heavyweight archival cotton rag, capturing every delicate gradient and stroke.",
    "Originals": "One-of-a-kind studio originals documenting profound human expressions, societal struggles, and emotional resilience.",
    "Larger Than Life": "Monumental portraits that magnify the human spirit, confronting the viewer with scale, visceral emotion, and raw presence.",
    "The Fence": "An evocative series examining barriers, confinement, and the longing for freedom through intense contrasts of shadow and light.",
    "Beauty in the Struggle": "The signature suite documenting how ordinary people navigate adversity, uncovering dignity, joy, and unyielding triumph in the process.",
    "Independent Works": "Singular studio explorations in charcoal and mixed mediums, capturing intimate, spontaneous moments of human contemplation."
};

// Site Settings
export async function getSiteSettings() {
    try {
        let settings = await prisma.siteSettings.findUnique({
            where: { id: 'main' }
        });

        if (!settings) {
            settings = await prisma.siteSettings.create({
                data: {
                    id: 'main',
                    categories: ['Physical', 'Fine Art Print', 'Originals'],
                    categoryStories: DEFAULT_CATEGORY_STORIES
                }
            });
        }

        const rawStories = (settings?.categoryStories && typeof settings.categoryStories === 'object')
            ? (settings.categoryStories as Record<string, string>)
            : {};

        return {
            ...settings,
            categoryStories: {
                ...DEFAULT_CATEGORY_STORIES,
                ...rawStories
            }
        };
    } catch (error) {
        console.error("Failed to fetch site settings:", error);
        // Return default fallback if DB fails
        return {
            id: 'main',
            heroImage: '/images/hero_bg_2.jpg',
            heroHeadline: 'Curated Artistic Expression',
            heroSubtext: 'Art is not what you see, but what you make others see.',
            whatsappNumber: '447000000000',
            contactEmail: 'contact@bollajjartistry.com',
            categories: ['Physical', 'Fine Art Print', 'Originals'],
            categoryStories: DEFAULT_CATEGORY_STORIES,
            updatedAt: new Date()
        };
    }
}

export async function updateSiteSettings(data: {
    heroImage?: string;
    heroHeadline?: string;
    heroSubtext?: string;
    whatsappNumber?: string;
    contactEmail?: string;
    categories?: string[];
    categoryStories?: Record<string, string> | any;
}) {
    return await prisma.siteSettings.upsert({
        where: { id: 'main' },
        update: data,
        create: {
            id: 'main',
            ...data
        }
    });
}
