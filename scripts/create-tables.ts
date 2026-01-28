
import { Pool } from "pg";
import "dotenv/config";

const connectionString = process.env.DATABASE_URL;

const pool = new Pool({
    connectionString,
    ssl: { rejectUnauthorized: false }
});

async function main() {
    console.log("Connecting to database...");
    const client = await pool.connect();
    console.log("Connected.");

    try {
        console.log("Creating table Artwork...");
        await client.query(`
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
        console.log("Table Artwork created successfully.");
    } catch (e) {
        console.error("Error creating table:", JSON.stringify(e, null, 2));
        process.exit(1);
    } finally {
        client.release();
        await pool.end();
    }
}

main();
