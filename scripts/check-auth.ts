
import { Client } from "pg";
import "dotenv/config";

const url = process.argv[2] || process.env.DATABASE_URL;

console.log("Testing connection to:", url.replace(/:([^:@]+)@/, ":****@"));

const client = new Client({
    connectionString: url,
    ssl: { rejectUnauthorized: false }, // Supabase pooler often needs this
});

async function main() {
    try {
        await client.connect();
        console.log("✅ Connection Successful!");
        await client.end();
    } catch (e) {
        console.error("❌ Connection Failed:", e.message);
        if (e.code) console.error("Error Code:", e.code);
        process.exit(1);
    }
}

main();
