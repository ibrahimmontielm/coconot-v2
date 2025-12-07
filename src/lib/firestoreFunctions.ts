import { db } from "./firebase";
import { collection, addDoc, getDocs, query, orderBy, Timestamp, where } from "firebase/firestore";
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
                portfolio: data.portfolio || [],
                whatsapp: data.whatsapp,
                email: data.email,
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
