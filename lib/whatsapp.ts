import { Artwork } from "@/types/artwork";

export function getWhatsAppLink(artwork: Artwork, phoneNumber: string = "1234567890") {
    // In a real app, phoneNumber should come from config/env/db
    const message = `Hello, I’m interested in this artwork from bollajjartistry:

Title: ${artwork.title}
Price: ${artwork.price > 0 ? artwork.currency + artwork.price : "Inquire"}
Type: ${artwork.type}
Link: ${typeof window !== 'undefined' ? window.location.href : ''}`;

    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}
