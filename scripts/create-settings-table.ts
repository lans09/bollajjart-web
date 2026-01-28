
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
        console.log("Creating table SiteSettings...");
        await client.query(`
            CREATE TABLE IF NOT EXISTS "SiteSettings" (
                "id" TEXT NOT NULL DEFAULT 'main',
                "heroImage" TEXT NOT NULL DEFAULT '/images/hero_bg_2.jpg',
                "heroHeadline" TEXT NOT NULL DEFAULT 'Curated Artistic Expression',
                "heroSubtext" TEXT NOT NULL DEFAULT 'Art is not what you see, but what you make others see.',
                "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

                CONSTRAINT "SiteSettings_pkey" PRIMARY KEY ("id")
            );
        `);
        console.log("Table SiteSettings created successfully.");

        // Insert default record if not exists
        await client.query(`
            INSERT INTO "SiteSettings" ("id", "updatedAt")
            VALUES ('main', CURRENT_TIMESTAMP)
            ON CONFLICT ("id") DO NOTHING;
        `);
        console.log("Default settings ensured.");

    } catch (e) {
        console.error("Error creating table:", JSON.stringify(e, null, 2));
        process.exit(1);
    } finally {
        client.release();
        await pool.end();
    }
}

main();
