import { Artwork } from "@/types/artwork";

export function getWhatsAppLink(artwork: Artwork, phoneNumber: string = "447000000000") {
    const cleanPhone = phoneNumber ? phoneNumber.replace(/\D/g, '') : "447000000000";

    const origin = typeof window !== 'undefined' 
        ? window.location.origin 
        : (process.env.NEXT_PUBLIC_SITE_URL || '');

    const artworkUrl = origin ? `${origin}/artwork/${artwork.id}` : `/artwork/${artwork.id}`;
    const priceDisplay = artwork.price > 0 ? `${artwork.currency}${artwork.price.toLocaleString()}` : "Inquire for Price";

    const message = `Hello Bollajj Artistry, I am interested in inquiring about this artwork:

Title: ${artwork.title}
Price: ${priceDisplay}
Medium: ${artwork.medium} (${artwork.type})
Reference Link: ${artworkUrl}`;

    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
