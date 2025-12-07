"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { SERVICES_OPTIONS, PRICE_OPTIONS, LOCATION_OPTIONS } from "@/lib/constants";

interface FilterState {
    search: string;
    services: string[];
    location: string;
    budget: string;
}

interface FilterSidebarProps {
    filters: FilterState;
    setFilters: (filters: FilterState) => void;
    className?: string;
}

export function FilterSidebar({ filters, setFilters, className }: FilterSidebarProps) {
    const toggleService = (service: string) => {
        const current = filters.services;
        const newServices = current.includes(service)
            ? current.filter((s) => s !== service)
            : [...current, service];
        setFilters({ ...filters, services: newServices });
    };

    return (
        <div className={cn("bg-white p-6 rounded-3xl border border-gray-100 shadow-sm sticky top-24", className)}>
            <div className="flex items-center gap-2 mb-6">
                <Search className="text-gray-400" size={20} />
                <h2 className="font-bold text-lg">Filtros</h2>
                {(filters.search || filters.services.length > 0 || filters.location || (filters.budget && filters.budget !== "Todo")) && (
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                            setFilters({ search: "", services: [], location: "", budget: "Todo" });
                        }}
                        className="ml-auto text-xs h-auto py-1 px-2 text-red-500 hover:text-red-600 hover:bg-red-50"
                    >
                        Limpiar
                    </Button>
                )}
            </div>

            <div className="space-y-8">
                {/* Search */}
                <div>
                    <Input
                        placeholder="Buscar agencia..."
                        value={filters.search}
                        onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                        className="bg-gray-50 border-gray-200"
                    />
                </div>

                {/* Services */}
                <div>
                    <h3 className="font-semibold text-sm mb-3 text-gray-900">Servicios</h3>
                    <div className="space-y-2">
                        {SERVICES_OPTIONS.map((service) => (
                            <label key={service} className="flex items-center gap-3 cursor-pointer group">
                                <div className={cn(
                                    "w-5 h-5 rounded-md border flex items-center justify-center transition-all duration-200",
                                    filters.services.includes(service)
                                        ? "bg-black border-black"
                                        : "border-gray-300 group-hover:border-gray-400 bg-white"
                                )}>
                                    {filters.services.includes(service) && <div className="w-2 h-2 bg-white rounded-sm" />}
                                </div>
                                <input
                                    type="checkbox"
                                    className="hidden"
                                    checked={filters.services.includes(service)}
                                    onChange={() => toggleService(service)}
                                />
                                <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">{service}</span>
                            </label>
                        ))}
                    </div>
                </div>

                {/* Location */}
                <div>
                    <h3 className="font-semibold text-sm mb-3 text-gray-900">Ubicación</h3>
                    <select
                        value={filters.location}
                        onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                        className="w-full p-2 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-black/5"
                    >
                        <option value="">Todas las ubicaciones</option>
                        {LOCATION_OPTIONS.map((loc) => (
                            <option key={loc} value={loc}>{loc}</option>
                        ))}
                    </select>
                </div>

                {/* Budget - NOW FUNCTIONAL */}
                <div>
                    <h3 className="font-semibold text-sm mb-3 text-gray-900">Presupuesto (Mensual/Proyecto)</h3>
                    <label className="flex items-center gap-3 cursor-pointer group mb-2">
                        <div className={cn(
                            "w-5 h-5 rounded-full border flex items-center justify-center transition-all duration-200",
                            filters.budget === "Todo"
                                ? "border-orange-500"
                                : "border-gray-300 group-hover:border-gray-400"
                        )}>
                            {filters.budget === "Todo" && <div className="w-2.5 h-2.5 bg-orange-500 rounded-full" />}
                        </div>
                        <input
                            type="radio"
                            name="budget"
                            value="Todo"
                            checked={filters.budget === "Todo"}
                            onChange={() => setFilters({ ...filters, budget: "Todo" })}
                            className="hidden"
                        />
                        <span className="text-sm text-gray-600">Todo</span>
                    </label>
                    <div className="space-y-2">
                        {PRICE_OPTIONS.map((budget) => (
                            <label key={budget} className="flex items-center gap-3 cursor-pointer group">
                                <div className={cn(
                                    "w-5 h-5 rounded-full border flex items-center justify-center transition-all duration-200",
                                    filters.budget === budget
                                        ? "border-orange-500"
                                        : "border-gray-300 group-hover:border-gray-400"
                                )}>
                                    {filters.budget === budget && <div className="w-2.5 h-2.5 bg-orange-500 rounded-full" />}
                                </div>
                                <input
                                    type="radio"
                                    name="budget"
                                    value={budget}
                                    checked={filters.budget === budget}
                                    onChange={() => setFilters({ ...filters, budget: budget })}
                                    className="hidden"
                                />
                                <span className="text-sm text-gray-600">{budget}</span>
                            </label>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}
