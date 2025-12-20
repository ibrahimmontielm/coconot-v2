"use client";

import { Search, MapPin, Briefcase, DollarSign } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/Popover";
import { cn } from "@/lib/utils";

interface FilterState {
    search: string;
    services: string[];
    location: string;
    budget: string;
}

interface SearchHeaderProps {
    filters: FilterState;
    setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
}

const budgetOptions = [
    "Todo",
    "$10k - $20k",
    "$20k - $50k",
    "$50k+",
];

const serviceOptions = [
    "Branding",
    "Social media",
    "Desarrollo web",
    "Publicidad (Ads)",
    "Producción de contenido",
    "Diseño gráfico",
    "Marketing integral",
];

const locationOptions = ["Todas las ubicaciones", "Ciudad de México", "Guadalajara", "Monterrey", "Remoto / Todo México"];

export function SearchHeader({ filters, setFilters }: SearchHeaderProps) {

    // Toggle service helper
    const toggleService = (service: string) => {
        setFilters((prev) => {
            const hasService = prev.services.includes(service);
            if (hasService) {
                return { ...prev, services: prev.services.filter((s) => s !== service) };
            } else {
                return { ...prev, services: [...prev.services, service] };
            }
        });
    };

    return (
        <div className="bg-brand-bg-secondary rounded-xl border border-brand-border/30 p-4 shadow-sm w-full h-fit flex flex-col gap-6 sticky top-24">
            <div>
                <h3 className="text-lg font-semibold mb-2 text-brand-text-main">Filtros</h3>
                <p className="text-sm text-brand-text-muted">Refina tu búsqueda</p>
            </div>

            {/* Search Bar */}
            <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-4 w-4 text-brand-text-muted/50" />
                </div>
                <Input
                    type="text"
                    placeholder="Buscar..."
                    className="pl-9 h-10 rounded-md border-brand-border focus:ring-brand-text-main focus:border-brand-text-main transition-all w-full text-sm"
                    value={filters.search}
                    onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                />
            </div>

            {/* Filter Group - Vertical Stack */}
            <div className="flex flex-col gap-3 w-full">

                {/* Services Popover */}
                <Popover>
                    <PopoverTrigger asChild>
                        <Button
                            variant="outline"
                            className={cn(
                                "w-full justify-start rounded-md border-brand-border/40 h-10 px-3 hover:border-brand-text-main/50 transition-colors text-sm font-normal",
                                filters.services.length > 0 && "bg-brand-bg-main/50 border-brand-text-main"
                            )}
                        >
                            <Briefcase size={16} className="mr-2 text-brand-text-muted" />
                            <span className="truncate">
                                {filters.services.length > 0 ? `${filters.services.length} Servicios` : "Servicios"}
                            </span>
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-64 p-4" align="start">
                        <h4 className="font-semibold mb-3 text-sm text-brand-text-main">Filtrar por Servicios</h4>
                        <div className="space-y-2 max-h-60 overflow-y-auto">
                            {serviceOptions.map((option) => (
                                <label key={option} className="flex items-center space-x-2 cursor-pointer hover:bg-brand-bg-main p-1 rounded transition-colors duration-200">
                                    <input
                                        type="checkbox"
                                        className="rounded text-brand-text-main focus:ring-brand-text-main"
                                        checked={filters.services.includes(option)}
                                        onChange={() => toggleService(option)}
                                    />
                                    <span className="text-sm text-brand-text-main">{option}</span>
                                </label>
                            ))}
                        </div>
                    </PopoverContent>
                </Popover>

                {/* Location Popover */}
                <Popover>
                    <PopoverTrigger asChild>
                        <Button
                            variant="outline"
                            className={cn(
                                "w-full justify-start rounded-md border-brand-border/40 h-10 px-3 hover:border-brand-text-main/50 transition-colors text-sm font-normal",
                                filters.location && "bg-brand-bg-main/50 border-brand-text-main"
                            )}
                        >
                            <MapPin size={16} className="mr-2 text-brand-text-muted" />
                            <span className="truncate">
                                {filters.location || "Ubicación"}
                            </span>
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-56 p-2" align="start">
                        <div className="space-y-1">
                            {locationOptions.map((loc) => (
                                <button
                                    key={loc}
                                    className={cn(
                                        "w-full text-left px-3 py-2 text-sm rounded-md transition-all duration-300 ease-in-out",
                                        (filters.location === loc || (loc === "Todas las ubicaciones" && filters.location === ""))
                                            ? "bg-brand-text-main text-brand-bg-main"
                                            : "hover:bg-brand-bg-main text-brand-text-muted hover:text-brand-text-main"
                                    )}
                                    onClick={() => setFilters({
                                        ...filters,
                                        location: loc === "Todas las ubicaciones" ? "" : loc
                                    })}
                                >
                                    {loc}
                                </button>
                            ))}
                        </div>
                    </PopoverContent>
                </Popover>

                {/* Budget Popover */}
                <Popover>
                    <PopoverTrigger asChild>
                        <Button
                            variant="outline"
                            className={cn(
                                "w-full justify-start rounded-md border-brand-border/40 h-10 px-3 hover:border-brand-text-main/50 transition-colors text-sm font-normal",
                                filters.budget !== "Todo" && "bg-brand-bg-main/50 border-brand-text-main"
                            )}
                        >
                            <DollarSign size={16} className="mr-2 text-brand-text-muted" />
                            <span className="truncate">
                                {filters.budget === "Todo" ? "Presupuesto" : filters.budget}
                            </span>
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-64 p-4" align="start">
                        <h4 className="font-semibold mb-3 text-sm text-brand-text-main">Rango de Precios</h4>
                        <div className="space-y-2">
                            {budgetOptions.map((option) => (
                                <label key={option} className="flex items-center space-x-2 cursor-pointer hover:bg-brand-bg-main p-1 rounded transition-colors duration-200">
                                    <input
                                        type="radio"
                                        name="budget"
                                        className="text-brand-text-main focus:ring-brand-text-main"
                                        checked={filters.budget === option}
                                        onChange={() => setFilters({ ...filters, budget: option })}
                                    />
                                    <span className="text-sm text-brand-text-main">{option}</span>
                                </label>
                            ))}
                        </div>
                    </PopoverContent>
                </Popover>

            </div>
        </div>
    );
}
