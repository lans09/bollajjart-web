import { createClient } from "@supabase/supabase-js";
import "dotenv/config";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

console.log("Connecting to Supabase URL:", supabaseUrl);
console.log("Using Key (first 10 chars):", supabaseKey.substring(0, 10) + "...");

const supabase = createClient(supabaseUrl, supabaseKey);

async function testStorage() {
    try {
        const { data: buckets, error } = await supabase.storage.listBuckets();
        if (error) {
            console.error("❌ Error listing buckets:", error.message);
            return;
        }

        console.log("✅ Successfully connected to Supabase Storage!");
        console.log("Existing Buckets:", buckets.map((b) => b.name));

        const hasArtworksBucket = buckets.some((b) => b.name === "artworks");
        if (hasArtworksBucket) {
            console.log("✅ 'artworks' bucket found and ready for image uploads!");
        } else {
            console.log("⚠️ 'artworks' bucket not found yet. Please create a public bucket named 'artworks' in Supabase Dashboard.");
        }
    } catch (e: any) {
        console.error("❌ Unexpected error:", e.message);
    }
}

testStorage();
