"use client";

import { Agency } from "@/lib/types";
import { Card } from "@/components/ui/Card";
import { BadgeCheck, MapPin, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

interface AgencyCardProps {
    agency: Agency;
}

export function AgencyCard({ agency }: AgencyCardProps) {
    return (
        <Card className="flex flex-col h-full group">
            <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                <Image
                    src={agency.image}
                    alt={agency.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {agency.isVerified && (
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 text-xs font-semibold text-blue-600 shadow-sm">
                        <BadgeCheck size={14} className="fill-blue-100" /> Verified
                    </div>
                )}
            </div>

            <div className="flex-1 p-5 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <h3 className="font-bold text-lg text-gray-900 group-hover:text-purple-600 transition-colors">
                            {agency.name}
                        </h3>
                        <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                            <MapPin size={14} />
                            {agency.location}
                        </div>
                    </div>
                </div>

                <p className="text-gray-600 text-sm line-clamp-2 mb-4 flex-1">
                    {agency.description}
                </p>

                <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                        {agency.services.slice(0, 3).map((service) => (
                            <span
                                key={service}
                                className="px-2 py-1 bg-gray-50 border border-gray-100 rounded-md text-xs font-medium text-gray-600"
                            >
                                {service}
                            </span>
                        ))}
                        {agency.services.length > 3 && (
                            <span className="px-2 py-1 bg-gray-50 border border-gray-100 rounded-md text-xs font-medium text-gray-600">
                                +{agency.services.length - 3}
                            </span>
                        )}
                    </div>

                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                        <span className="text-sm font-semibold text-gray-900">
                            {agency.priceRange.split(' ')[0]} <span className="text-gray-400 font-normal text-xs">start</span>
                        </span>
                        <Link href={`/agencias/${agency.id}`}>
                            <Button variant="ghost" size="sm" className="text-purple-600 hover:text-purple-700 hover:bg-purple-50 p-0 h-auto font-semibold">
                                Ver Perfil <ArrowRight size={14} className="ml-1" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </Card>
    );
}
