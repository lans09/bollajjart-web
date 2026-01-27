import fs from 'fs';
import path from 'path';
import { Artwork } from '@/types/artwork';

const dataDir = path.join(process.cwd(), 'data');
const artworksFile = path.join(dataDir, 'artworks.json');

// Ensure data directory exists
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

export async function getArtworks(): Promise<Artwork[]> {
    try {
        if (!fs.existsSync(artworksFile)) {
            return [];
        }
        const data = fs.readFileSync(artworksFile, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        console.error("Error reading artworks:", error);
        return [];
    }
}

export async function saveArtworks(artworks: Artwork[]): Promise<void> {
    try {
        fs.writeFileSync(artworksFile, JSON.stringify(artworks, null, 2), 'utf-8');
    } catch (error) {
        console.error("Error saving artworks:", error);
        throw new Error("Failed to save artworks");
    }
}

export async function getArtworkById(id: string): Promise<Artwork | undefined> {
    const artworks = await getArtworks();
    return artworks.find((a) => a.id === id);
}

// Seed function removed to avoid dependency on deleted file
