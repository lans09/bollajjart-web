import { createClient } from "@supabase/supabase-js";
import "dotenv/config";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

const supabase = createClient(supabaseUrl, supabaseKey);

async function testUpload() {
    try {
        const dummyBuffer = Buffer.from("test image data");
        const fileName = `test_${Date.now()}.txt`;

        console.log("Attempting test upload to 'artworks' bucket...");
        const { data, error } = await supabase.storage
            .from("artworks")
            .upload(fileName, dummyBuffer, {
                contentType: "text/plain",
                upsert: true,
            });

        if (error) {
            console.error("❌ Upload failed:", error.message);
            return;
        }

        const { data: publicUrlData } = supabase.storage
            .from("artworks")
            .getPublicUrl(fileName);

        console.log("🎉 SUCCESS! File uploaded to Supabase Storage!");
        console.log("Public CDN URL:", publicUrlData.publicUrl);
    } catch (e: any) {
        console.error("❌ Test failed:", e.message);
    }
}

testUpload();
