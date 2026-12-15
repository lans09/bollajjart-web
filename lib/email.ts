import { Resend } from "resend";
import { Artwork } from "@/types/artwork";

const PLACEHOLDER_KEYS = new Set([
    "",
    "re_your_resend_api_key_here",
    "your_resend_api_key",
]);

function escapeHtml(value: string): string {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function resolveAbsoluteUrl(pathOrUrl: string | undefined, siteUrl: string): string {
    if (!pathOrUrl) return "";
    if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
    const base = siteUrl.replace(/\/+$/, "");
    const cleanPath = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
    return base ? `${base}${cleanPath}` : "";
}

export interface SendArtworkDetailsOptions {
    to: string;
    recipientName?: string;
    artwork: Artwork;
    siteUrl: string;
    whatsappNumber: string;
    contactEmail?: string;
}

export function buildArtworkDetailsEmailHtml({
    recipientName,
    artwork,
    siteUrl,
    whatsappNumber,
    contactEmail,
}: Omit<SendArtworkDetailsOptions, "to">): { subject: string; html: string; text: string } {
    const cleanSiteUrl = siteUrl.replace(/\/+$/, "");
    const artworkUrl = cleanSiteUrl ? `${cleanSiteUrl}/artwork/${artwork.id}` : `/artwork/${artwork.id}`;
    const imageUrl = resolveAbsoluteUrl(artwork.image, cleanSiteUrl);
    const priceDisplay =
        artwork.price > 0
            ? `${artwork.currency}${artwork.price.toLocaleString()}`
            : "Inquire for Price";

    const cleanPhone = (whatsappNumber || "447000000000").replace(/\D/g, "");
    const waMessage = `Hello Bollajj Artistry, I received the artwork dossier and would like to inquire about "${artwork.title}" (${priceDisplay}). Reference: ${artworkUrl}`;
    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(waMessage)}`;

    const safeTitle = escapeHtml(artwork.title);
    const safeType = escapeHtml(artwork.type);
    const safeMedium = escapeHtml(artwork.medium);
    const safePrice = escapeHtml(priceDisplay);
    const safeStatus = escapeHtml(artwork.status);
    const safeDescription = artwork.description ? escapeHtml(artwork.description) : "";
    const safeDimensions = artwork.dimensions ? escapeHtml(artwork.dimensions) : "";
    const safeMaterials = artwork.materials ? escapeHtml(artwork.materials) : "";
    const safeLicensing = artwork.licensing ? escapeHtml(artwork.licensing) : "";
    const safeGreeting = recipientName?.trim()
        ? `Dear ${escapeHtml(recipientName.trim())},`
        : "Hello,";

    const specRows: Array<{ label: string; value: string }> = [
        { label: "Category", value: safeType },
        { label: "Medium", value: safeMedium },
        ...(safeDimensions ? [{ label: "Dimensions", value: safeDimensions }] : []),
        ...(safeMaterials ? [{ label: "Materials", value: safeMaterials }] : []),
        ...(safeLicensing ? [{ label: "Edition / Licensing", value: safeLicensing }] : []),
        { label: "Availability", value: safeStatus },
        { label: "Valuation", value: safePrice },
    ];

    const specRowsHtml = specRows
        .map(
            (row) => `
            <tr>
                <td style="padding: 11px 0; border-bottom: 1px solid #E7E5E0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #78716C;">
                    ${row.label}
                </td>
                <td align="right" style="padding: 11px 0; border-bottom: 1px solid #E7E5E0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 13px; font-weight: 500; color: #171717;">
                    ${row.value}
                </td>
            </tr>`
        )
        .join("");

    const tagsHtml =
        artwork.tags && artwork.tags.length > 0
            ? `<p style="margin: 20px 0 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #78716C;">
                ${artwork.tags.map((t) => `#${escapeHtml(t)}`).join(" &nbsp;&middot;&nbsp; ")}
               </p>`
            : "";

    const imageBlockHtml = imageUrl
        ? `
        <tr>
            <td style="padding: 0 36px 28px;">
                <div style="background-color: #FFFFFF; border: 1px solid #E7E5E0; padding: 14px;">
                    <img
                        src="${escapeHtml(imageUrl)}"
                        alt="${safeTitle}"
                        style="display: block; width: 100%; max-height: 460px; object-fit: contain; margin: 0 auto;"
                    />
                </div>
            </td>
        </tr>`
        : "";

    const descriptionBlockHtml = safeDescription
        ? `
        <div style="margin: 22px 0 26px; padding-left: 16px; border-left: 2px solid #D6D3CD; font-family: Georgia, 'Times New Roman', serif; font-style: italic; font-size: 15px; line-height: 1.7; color: #44403C;">
            &ldquo;${safeDescription}&rdquo;
        </div>`
        : "";

    const ctaButtonHtml =
        artwork.status === "Available"
            ? `<a href="${escapeHtml(whatsappUrl)}" style="display: inline-block; background-color: #171717; color: #FFFFFF; text-decoration: none; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 11px; font-weight: 600; letter-spacing: 0.22em; text-transform: uppercase; padding: 15px 30px;">
                    Inquire via WhatsApp
               </a>`
            : `<span style="display: inline-block; border: 1px solid #D6D3CD; color: #78716C; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 11px; font-weight: 600; letter-spacing: 0.22em; text-transform: uppercase; padding: 14px 28px;">
                    ${artwork.status === "Sold" ? "Acquired / Sold" : "Currently Reserved"}
               </span>`;

    const subject = `Artwork Dossier: ${artwork.title} — Bollajjartistry`;

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${safeTitle} — Bollajjartistry</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F3F1EC; color: #171717;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #F3F1EC; padding: 32px 16px;">
        <tr>
            <td align="center">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width: 600px; background-color: #FAF9F6; border: 1px solid #E7E5E0;">
                    <!-- Header -->
                    <tr>
                        <td style="padding: 32px 36px 24px; border-bottom: 1px solid #E7E5E0; text-align: center;">
                            <div style="font-family: Georgia, 'Times New Roman', serif; font-size: 20px; letter-spacing: 0.24em; text-transform: uppercase; color: #171717;">
                                Bollajjartistry
                            </div>
                            <div style="margin-top: 6px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 10px; letter-spacing: 0.26em; text-transform: uppercase; color: #78716C;">
                                Artwork Dossier &amp; Provenance Sheet
                            </div>
                        </td>
                    </tr>

                    <!-- Intro -->
                    <tr>
                        <td style="padding: 28px 36px 20px;">
                            <p style="margin: 0 0 12px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 14px; line-height: 1.6; color: #44403C;">
                                ${safeGreeting}
                            </p>
                            <p style="margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 14px; line-height: 1.65; color: #57534E;">
                                Thank you for viewing <strong style="color: #171717;">${safeTitle}</strong>. Below are the complete studio specifications, curatorial notes, and acquisition details for your records.
                            </p>
                        </td>
                    </tr>

                    ${imageBlockHtml}

                    <!-- Title & Details -->
                    <tr>
                        <td style="padding: 0 36px 32px;">
                            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 10px; letter-spacing: 0.24em; text-transform: uppercase; color: #78716C;">
                                ${safeType} &bull; ${safeMedium}
                            </div>
                            <h1 style="margin: 8px 0 6px; font-family: Georgia, 'Times New Roman', serif; font-size: 30px; font-weight: 400; line-height: 1.2; color: #171717;">
                                ${safeTitle}
                            </h1>
                            <div style="font-family: Georgia, 'Times New Roman', serif; font-size: 22px; color: #171717;">
                                ${safePrice}
                            </div>

                            ${descriptionBlockHtml}

                            <!-- Specifications Table -->
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top: 20px; border-top: 1px solid #E7E5E0;">
                                ${specRowsHtml}
                            </table>

                            ${tagsHtml}

                            <!-- Provenance Note -->
                            <div style="margin-top: 26px; padding: 16px 18px; background-color: #FFFFFF; border: 1px solid #E7E5E0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 12px; line-height: 1.65; color: #57534E;">
                                <strong style="color: #171717; text-transform: uppercase; letter-spacing: 0.12em; font-size: 10px; display: block; margin-bottom: 4px;">
                                    Provenance &amp; Studio Guarantee
                                </strong>
                                Every piece from Bollajjartistry ships directly from the studio in protective archival packaging and is accompanied by a hand-signed Certificate of Authenticity.
                            </div>

                            <!-- Actions -->
                            <div style="margin-top: 28px; text-align: center;">
                                ${ctaButtonHtml}
                                <div style="margin-top: 16px;">
                                    <a href="${escapeHtml(artworkUrl)}" style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: #171717; text-decoration: underline;">
                                        View Artwork Online &rarr;
                                    </a>
                                </div>
                            </div>
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td style="padding: 22px 36px; border-top: 1px solid #E7E5E0; text-align: center; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 11px; line-height: 1.6; color: #78716C;">
                            Bollajjartistry Studio${contactEmail ? ` &middot; ${escapeHtml(contactEmail)}` : ""}<br />
                            You received this artwork dossier because you requested full details while browsing Bollajjartistry.
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>`;

    const textLines = [
        `BOLLAJJARTISTRY — ARTWORK DOSSIER`,
        ``,
        recipientName?.trim() ? `Dear ${recipientName.trim()},` : `Hello,`,
        ``,
        `Thank you for viewing "${artwork.title}". Here are the full details:`,
        ``,
        `Title: ${artwork.title}`,
        `Category: ${artwork.type}`,
        `Medium: ${artwork.medium}`,
        `Price: ${priceDisplay}`,
        ...(artwork.dimensions ? [`Dimensions: ${artwork.dimensions}`] : []),
        ...(artwork.materials ? [`Materials: ${artwork.materials}`] : []),
        ...(artwork.licensing ? [`Edition / Licensing: ${artwork.licensing}`] : []),
        `Availability: ${artwork.status}`,
        ...(artwork.description ? [``, `Notes: "${artwork.description}"`] : []),
        ``,
        `View online: ${artworkUrl}`,
        ...(artwork.status === "Available" ? [`Inquire via WhatsApp: ${whatsappUrl}`] : []),
        ``,
        `Every piece includes a hand-signed Certificate of Authenticity.`,
    ];

    return { subject, html, text: textLines.join("\n") };
}

export async function sendArtworkDetailsEmail(options: SendArtworkDetailsOptions) {
    const apiKey = process.env.RESEND_API_KEY?.trim() || "";
    if (!apiKey || PLACEHOLDER_KEYS.has(apiKey)) {
        throw new Error(
            "RESEND_API_KEY is not configured. Add your real Resend API key to .env and restart the server."
        );
    }

    const from = process.env.RESEND_FROM_EMAIL?.trim() || "Bollajjartistry <studio@cardorva.online>";
    const resend = new Resend(apiKey);
    const { subject, html, text } = buildArtworkDetailsEmailHtml(options);

    const { data, error } = await resend.emails.send({
        from,
        to: [options.to],
        replyTo: options.contactEmail || undefined,
        subject,
        html,
        text,
    });

    if (error) {
        throw new Error(error.message || "Failed to send email via Resend.");
    }

    return data;
}
