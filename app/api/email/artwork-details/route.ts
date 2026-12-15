import { NextRequest, NextResponse } from "next/server";
import { getArtworkById, getSiteSettings } from "@/lib/db";
import { sendArtworkDetailsEmail } from "@/lib/email";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const defaultTo =
            process.env.RESEND_DEFAULT_TO_EMAIL?.trim() || "lanre@syncskills.com.au";
        const email =
            typeof body?.email === "string" && body.email.trim()
                ? body.email.trim()
                : defaultTo;
        const artworkId = typeof body?.artworkId === "string" ? body.artworkId.trim() : "";
        const name = typeof body?.name === "string" ? body.name.trim().slice(0, 80) : undefined;

        if (!email || !EMAIL_REGEX.test(email)) {
            return NextResponse.json(
                { error: "Please enter a valid email address." },
                { status: 400 }
            );
        }

        if (!artworkId) {
            return NextResponse.json(
                { error: "Missing artwork ID." },
                { status: 400 }
            );
        }

        const [artwork, settings] = await Promise.all([
            getArtworkById(artworkId),
            getSiteSettings(),
        ]);

        if (!artwork) {
            return NextResponse.json(
                { error: "Artwork not found." },
                { status: 404 }
            );
        }

        const origin =
            process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
            request.headers.get("origin") ||
            `${request.nextUrl.protocol}//${request.nextUrl.host}`;

        const result = await sendArtworkDetailsEmail({
            to: email,
            recipientName: name,
            artwork,
            siteUrl: origin,
            whatsappNumber: settings.whatsappNumber || "447000000000",
            contactEmail: settings.contactEmail || undefined,
        });

        console.log(
            `[POST /api/email/artwork-details] Sent to ${email} for "${artwork.title}" (Resend ID: ${result?.id || "unknown"})`
        );

        return NextResponse.json({
            success: true,
            id: result?.id,
            message: `Full details for "${artwork.title}" sent to ${email}.`,
        });
    } catch (error) {
        const message =
            error instanceof Error ? error.message : "Unable to send artwork details email.";
        console.error("[POST /api/email/artwork-details] Error:", error);
        const status = message.includes("RESEND_API_KEY") ? 503 : 500;
        return NextResponse.json({ error: message }, { status });
    }
}
