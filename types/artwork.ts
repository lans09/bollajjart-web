export interface Artwork {
    id: string;
    title: string;
    price: number;
    currency: string;
    medium: string;
    type: "Physical" | "Digital";
    status: "Available" | "Sold" | "Reserved";
    image: string;
    description?: string;
    dimensions?: string; // Physical only
    materials?: string; // Physical only
    licensing?: string; // Digital only
    tags: string[];
    isFeatured?: boolean;
}
