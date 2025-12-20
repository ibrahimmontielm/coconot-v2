import { useState, useEffect } from "react";
import { Agency } from "@/lib/types";
import { getAgencyById } from "@/lib/firestoreFunctions";

export function useAgency(id: string) {
    const [agency, setAgency] = useState<Agency | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!id) return;

        const fetchAgency = async () => {
            setLoading(true);
            try {
                const data = await getAgencyById(id);
                setAgency(data);
            } catch (err) {
                console.error("Error fetching agency:", err);
                setError("Error al cargar la agencia");
            } finally {
                setLoading(false);
            }
        };

        fetchAgency();
    }, [id]);

    return agency;
}
