import { db } from "./firebase";
import { collection, addDoc, getDocs, query, orderBy, Timestamp, where, doc, getDoc } from "firebase/firestore";
import { Agency } from "./types";

const COLLECTION_NAME = "agencies_registrations";

export async function addAgencyRegistration(data: Omit<Agency, "id" | "isVerified" | "createdAt">) {
    try {
        const docRef = await addDoc(collection(db, COLLECTION_NAME), {
            ...data,
            isVerified: false, // Default to unverified on registration
            createdAt: Timestamp.now(),
        });
        return docRef.id;
    } catch (error) {
        console.error("Error adding agency registration: ", error);
        throw error;
    }
}



export async function getAgencies(): Promise<Agency[]> {
    try {
        // Fetch ALL agencies without any server-side filters
        // All filtering will be done client-side
        const q = query(
            collection(db, COLLECTION_NAME),
            orderBy("createdAt", "desc")
        );

        const querySnapshot = await getDocs(q);
        const agencies: Agency[] = [];

        querySnapshot.forEach((doc) => {
            const data = doc.data();


            // Intelligent link extraction from portfolio array as fallback
            const portfolio = data.portfolio || [];
            const websiteFallback = portfolio.find((link: string) => !link.includes('instagram.com') && !link.includes('behance.net') && !link.includes('facebook.com'));
            const instagramFallback = portfolio.find((link: string) => link.includes('instagram.com'));
            const behanceFallback = portfolio.find((link: string) => link.includes('behance.net'));

            agencies.push({
                id: doc.id,
                name: data.name,
                description: data.description,
                services: data.services || [],
                location: data.location,
                priceRange: data.priceRange,
                isVerified: data.isVerified || false,
                specialty: data.specialty,
                image: data.image,
                portfolio: portfolio,
                whatsapp: data.whatsapp || data.WhatsApp,
                email: data.email || data.Email,
                website: data.website || data.Website || data.web || websiteFallback,
                instagram: data.instagram || data.Instagram || data.ig || instagramFallback,
                behance: data.behance || data.Behance || data.portfolio_url || behanceFallback,
                createdAt: data.createdAt
            });
        });

        return agencies;
    } catch (error) {
        console.error("Error getting agencies: ", error);
        throw error;
    }
}

// Keep backward compatibility if needed, or alias
export const getAllAgencies = () => getAgencies();

export async function getAgencyById(id: string): Promise<Agency | null> {
    try {
        const docRef = doc(db, COLLECTION_NAME, id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            const data = docSnap.data();
            const portfolio = data.portfolio || [];
            return {
                id: docSnap.id,
                name: data.name,
                description: data.description,
                services: data.services || [],
                location: data.location,
                priceRange: data.priceRange,
                isVerified: data.isVerified || false,
                specialty: data.specialty,
                image: data.image,
                portfolio: portfolio,
                whatsapp: data.whatsapp || data.WhatsApp,
                email: data.email || data.Email,
                website: data.website || data.Website || data.web || portfolio.find((link: string) => !link.includes('instagram.com') && !link.includes('behance.net') && !link.includes('facebook.com')),
                instagram: data.instagram || data.Instagram || data.ig || portfolio.find((link: string) => link.includes('instagram.com')),
                behance: data.behance || data.Behance || data.portfolio_url || portfolio.find((link: string) => link.includes('behance.net')),
                createdAt: data.createdAt
            };
        } else {
            console.log("No such document!");
            return null;
        }
    } catch (error) {
        console.error("Error getting agency by id:", error);
        throw error;
    }
}
