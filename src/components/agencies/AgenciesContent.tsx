"use client";

import { useState, useMemo, useEffect } from "react";
import { Agency } from "@/lib/types";
import { getAgencies } from "@/lib/firestoreFunctions";
import { AgencyCard } from "@/components/agencies/AgencyCard";
import { SearchHeader } from "@/components/agencies/SearchHeader";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import AgencyDetailOverlay from '@/components/agencies/AgencyDetailOverlay';

export default function AgenciesContent() {
    const [agencies, setAgencies] = useState<Agency[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Estado para la agencia seleccionada (Overlay)
    const [selectedAgency, setSelectedAgency] = useState<Agency | null>(null);

    const [filters, setFilters] = useState({
        search: "",
        services: [] as string[],
        location: "",
        budget: "Todo",
    });

    // Fetch all agencies once on mount (no server-side filtering)
    useEffect(() => {
        async function fetchAgencies() {
            setLoading(true);
            try {
                // Fetch ALL agencies - filtering will be done client-side
                const fetchedAgencies = await getAgencies();

                setAgencies(fetchedAgencies);
            } catch (err) {
                console.error(err);
                setError("Error al cargar las agencias. Por favor intenta de nuevo.");
            } finally {
                setLoading(false);
            }
        }
        fetchAgencies();
    }, []); // Fetch once on mount only

    // Client-side filtering for all filter types
    const filteredAgencies = useMemo(() => {
        return agencies.filter((agency) => {
            // 1. Search filter (name or description)
            const matchesSearch =
                !filters.search ||
                agency.name.toLowerCase().includes(filters.search.toLowerCase()) ||
                agency.description.toLowerCase().includes(filters.search.toLowerCase());

            // 2. Services filter (agency must have ALL selected services)
            const matchesServices =
                filters.services.length === 0 ||
                filters.services.every((service) => agency.services.includes(service));

            // 3. Location filter (exact match)
            const matchesLocation =
                !filters.location ||
                filters.location === "" ||
                agency.location === filters.location;

            // 4. Budget filter (STRING COMPARISON - exact match)
            const matchesBudget =
                !filters.budget ||
                filters.budget === "Todo" ||
                agency.priceRange === filters.budget;

            return matchesSearch && matchesServices && matchesLocation && matchesBudget;
        });
    }, [filters, agencies]);

    // Handlers para abrir/cerrar el overlay
    const handleViewProfile = (agency: Agency) => {
        setSelectedAgency(agency);
    };

    const handleCloseOverlay = () => {
        setSelectedAgency(null);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-brand-bg-main flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <Loader2 size={40} className="animate-spin text-brand-text-muted" />
                    <p className="text-brand-text-muted font-medium">Cargando agencias...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-brand-bg-main flex items-center justify-center">
                <div className="text-center p-8">
                    <p className="text-red-500 mb-4">{error}</p>
                    <Button onClick={() => window.location.reload()} variant="primary">Reintentar</Button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-brand-bg-main">
            {/* Renderizado del Overlay */}
            <AgencyDetailOverlay
                agency={selectedAgency}
                onClose={handleCloseOverlay}
            />

            <div className="container mx-auto px-4 py-8">

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

                    {/* Sidebar Column */}
                    <div className="lg:col-span-1 h-fit">
                        <SearchHeader filters={filters} setFilters={setFilters} />
                    </div>

                    {/* Main Content Column */}
                    <div className="lg:col-span-3">
                        <div className="mb-6">
                            <h1 className="text-3xl font-bold text-brand-text-main mb-2">Agencias Verificadas</h1>
                            <div className="flex justify-between items-end">
                                <div>
                                    <p className="text-brand-text-muted">Encuentra el partner ideal entre {agencies.length} agencias destacadas.</p>
                                </div>
                                <div className="text-sm text-brand-text-muted/60">
                                    Mostrando {filteredAgencies.length} resultados
                                </div>
                            </div>
                        </div>

                        {filteredAgencies.length === 0 ? (
                            <div className="text-center py-20 bg-brand-bg-secondary/30 rounded-2xl border border-dashed border-brand-border/40">
                                <p className="text-brand-text-muted text-lg">No encontramos agencias con esos filtros o aún no hay agencias registradas.</p>
                                <Button
                                    variant="ghost"
                                    className="mt-4 text-brand-text-muted hover:text-brand-text-main"
                                    onClick={() => setFilters({ search: "", services: [], location: "", budget: "Todo" })}
                                >
                                    Limpiar búsqueda
                                </Button>
                            </div>
                        ) : (
                            <motion.div
                                layout
                                className="grid grid-cols-1 md:grid-cols-2 gap-6"
                            >
                                <AnimatePresence>
                                    {filteredAgencies.map((agency) => (
                                        <motion.div
                                            key={agency.id}
                                            layout
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.9 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <AgencyCard
                                                agency={agency}
                                                onViewProfile={handleViewProfile}
                                            />
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
