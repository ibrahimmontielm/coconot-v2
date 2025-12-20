export interface Agency {
    id: string; // Changed to required as it's always present in fetched/mock data
    name: string;
    description: string;
    services: string[];
    location: string;
    priceRange: string;
    isVerified: boolean;
    specialty: string; // Primary specialty
    image: string; // Logo or main image
    portfolio: string[];
    whatsapp?: string;
    email?: string;
    website?: string;
    instagram?: string;
    behance?: string;
    createdAt?: any; // Firestore Timestamp
}
