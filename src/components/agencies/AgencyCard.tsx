"use client";

import { Agency } from "@/lib/types";
import { Card } from "@/components/ui/Card";
import { BadgeCheck, MapPin, ArrowRight } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";

interface AgencyCardProps {
    agency: Agency;
    onViewProfile: (agency: Agency) => void;
}

export function AgencyCard({ agency, onViewProfile }: AgencyCardProps) {
    return (
        <Card className="flex flex-col h-full group bg-brand-bg-secondary border border-brand-border/30 hover:border-brand-border/50 transition-all duration-300 ease-in-out shadow-sm hover:shadow-md">
            <div className="relative h-48 w-full overflow-hidden bg-brand-bg-secondary">
                <Image
                    src={agency.image}
                    alt={agency.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {agency.isVerified && (
                    <div className="absolute top-4 right-4 bg-brand-bg-main/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 text-xs font-semibold text-brand-text-muted shadow-sm border border-brand-border/20">
                        <BadgeCheck size={14} className="fill-brand-bg-secondary" /> Verified
                    </div>
                )}
            </div>

            <div className="flex-1 p-5 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <h3 className="font-bold text-lg text-brand-text-main group-hover:text-brand-text-muted transition-colors duration-300">
                            {agency.name}
                        </h3>
                        <div className="flex items-center gap-1 text-sm text-brand-text-muted mt-1">
                            <MapPin size={14} />
                            {agency.location}
                        </div>
                    </div>
                </div>

                <p className="text-brand-text-muted text-sm line-clamp-2 mb-4 flex-1">
                    {agency.description}
                </p>

                <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                        {agency.services.slice(0, 3).map((service) => (
                            <span
                                key={service}
                                className="px-2 py-1 bg-brand-bg-main border border-brand-border/30 rounded-md text-xs font-medium text-brand-text-muted"
                            >
                                {service}
                            </span>
                        ))}
                        {agency.services.length > 3 && (
                            <span className="px-2 py-1 bg-brand-bg-main border border-brand-border/30 rounded-md text-xs font-medium text-brand-text-muted">
                                +{agency.services.length - 3}
                            </span>
                        )}
                    </div>

                    <div className="pt-4 border-t border-brand-border/20 flex items-center justify-between">
                        <span className="text-sm font-semibold text-brand-text-main">
                            {agency.priceRange.split(' ')[0]} <span className="text-brand-text-muted font-normal text-xs">start</span>
                        </span>

                        <Button
                            variant="ghost"
                            size="sm"
                            className="text-brand-text-main hover:text-brand-text-muted hover:bg-brand-bg-main/50 p-2 h-auto font-semibold transition-all duration-300"
                            onClick={() => onViewProfile(agency)}
                        >
                            Ver Perfil <ArrowRight size={14} className="ml-1" />
                        </Button>
                    </div>
                </div>
            </div>
        </Card>
    );
}
