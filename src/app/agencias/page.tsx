"use client";

import { useState, useMemo, useEffect } from "react";
import { Agency } from "@/lib/types";
import { getAgencies } from "@/lib/firestoreFunctions";
import { AgencyCard } from "@/components/agencies/AgencyCard";
import { FilterSidebar } from "@/components/agencies/FilterSidebar";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function AgenciesPage() {
    const [agencies, setAgencies] = useState<Agency[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showMobileFilters, setShowMobileFilters] = useState(false);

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

    if (loading) {
        return (
            <div className="min-h-screen bg-[#F9F9F7] flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <Loader2 size={40} className="animate-spin text-purple-600" />
                    <p className="text-gray-500 font-medium">Cargando agencias...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-[#F9F9F7] flex items-center justify-center">
                <div className="text-center p-8">
                    <p className="text-red-500 mb-4">{error}</p>
                    <Button onClick={() => window.location.reload()}>Reintentar</Button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#F9F9F7]">
            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col md:flex-row gap-8 items-start">

                    {/* Mobile Filter Toggle */}
                    <div className="md:hidden w-full flex justify-between items-center mb-4">
                        <h1 className="text-2xl font-bold">Agencias</h1>
                        <Button onClick={() => setShowMobileFilters(!showMobileFilters)} size="sm" variant="outline">
                            <SlidersHorizontal size={16} /> Filtros
                        </Button>
                    </div>

                    {/* Sidebar */}
                    <div className={`
            fixed inset-0 z-40 bg-white p-6 transform transition-transform duration-300 md:translate-x-0 md:static md:bg-transparent md:p-0 md:w-1/4 md:block
            ${showMobileFilters ? "translate-x-0" : "-translate-x-full"}
        `}>
                        <div className="md:hidden flex justify-end mb-4">
                            <Button variant="ghost" size="sm" onClick={() => setShowMobileFilters(false)}>Cerrar</Button>
                        </div>
                        <FilterSidebar filters={filters} setFilters={setFilters} />
                    </div>

                    {/* Overlay for mobile */}
                    {showMobileFilters && (
                        <div
                            className="fixed inset-0 bg-black/50 z-30 md:hidden"
                            onClick={() => setShowMobileFilters(false)}
                        />
                    )}

                    {/* Grid */}
                    <div className="w-full md:w-3/4">
                        <div className="mb-6 hidden md:block">
                            <h1 className="text-3xl font-bold text-gray-900">Agencias Verificadas</h1>
                            <p className="text-gray-500 mt-2">Encuentra el partner ideal entre {agencies.length} agencias destacadas.</p>
                        </div>

                        {filteredAgencies.length === 0 ? (
                            <div className="text-center py-20 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                                <p className="text-gray-500 text-lg">No encontramos agencias con esos filtros o aún no hay agencias registradas.</p>
                                <Button
                                    variant="ghost"
                                    className="mt-4 text-orange-600"
                                    onClick={() => setFilters({ search: "", services: [], location: "", budget: "Todo" })}
                                >
                                    Limpiar búsqueda
                                </Button>
                            </div>
                        ) : (
                            <motion.div
                                layout
                                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6"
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
                                            <AgencyCard agency={agency} />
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
