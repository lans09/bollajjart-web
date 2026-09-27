export interface Artwork {
    id: string;
    title: string;
    price: number;
    currency: string;
    medium: string;
    type: string;
    status: "Available" | "Sold" | "Reserved";
    image: string;
    description?: string;
    dimensions?: string;
    materials?: string;
    licensing?: string;
    tags: string[];
    isFeatured?: boolean;
}
