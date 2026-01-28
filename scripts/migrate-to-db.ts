import { PrismaClient } from "@prisma/client";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import fs from "fs";
import path from "path";
import "dotenv/config"; // Ensure env vars are loaded

const connectionString = `${process.env.DATABASE_URL}`;

const pool = new Pool({
    connectionString,
    ssl: { rejectUnauthorized: false } // Required for some Supabase pooler connections
});
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    const dataPath = path.join(process.cwd(), "data", "artworks.json");
    const data = fs.readFileSync(dataPath, "utf-8");
    const artworks = JSON.parse(data);

    console.log(`Found ${artworks.length} artworks to migrate.`);

    // Create table manually if not exists
    await pool.query(`
        CREATE TABLE IF NOT EXISTS "Artwork" (
            "id" TEXT NOT NULL,
            "title" TEXT NOT NULL,
            "price" DOUBLE PRECISION NOT NULL,
            "currency" TEXT NOT NULL DEFAULT '£',
            "medium" TEXT NOT NULL,
            "type" TEXT NOT NULL,
            "status" TEXT NOT NULL DEFAULT 'Available',
            "image" TEXT NOT NULL,
            "description" TEXT,
            "dimensions" TEXT,
            "materials" TEXT,
            "licensing" TEXT,
            "tags" TEXT[],
            "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
            "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

            CONSTRAINT "Artwork_pkey" PRIMARY KEY ("id")
        );
    `);
    console.log("Table Artwork validated/created.");

    for (const art of artworks) {
        await prisma.artwork.create({
            data: {
                id: art.id,
                title: art.title,
                price: art.price,
                currency: art.currency,
                medium: art.medium,
                type: art.type,
                status: art.status,
                image: art.image,
                description: art.description,
                dimensions: art.dimensions,
                materials: art.materials,
                licensing: art.licensing,
                tags: art.tags,
            },
        });
        console.log(`Migrated: ${art.title}`);
    }
    console.log("Migration complete.");
}

main()
    .catch((e) => {
        console.error(JSON.stringify(e, null, 2));
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
