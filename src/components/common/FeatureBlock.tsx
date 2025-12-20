"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useInView } from "framer-motion";

const features = [
    {
        id: "verification",
        title: "Verificación Rigurosa",
        description: "Cada agencia en nuestra plataforma pasa por un proceso de verificación manual para asegurar calidad y confianza. Validamos referencias, revisamos legalidad y confirmamos experiencia.",
        image: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&q=80&w=600",
    },
    {
        id: "connection",
        title: "Conexión Directa",
        description: "Sin intermediarios, comisiones ocultas o tiempos de espera. Contacta directamente a los tomadores de decisiones de las agencias que realmente te interesan y comienza tu proyecto hoy.",
        image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=600",
    },
    {
        id: "portfolio",
        title: "Portfolio Validado",
        description: "Explora casos de éxito reales y comprobados. Lo que ves es lo que obtienes. Nuestra plataforma te permite ver el trabajo auténtico de cada agencia antes de contactar.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600",
    },
];

export function FeatureBlock() {
    const [activeFeature, setActiveFeature] = useState(features[0].id);

    return (
        <section className="bg-brand-bg-main py-24 md:py-32">
            <div className="container mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 relative">

                    {/* Sticky Sidebar List - Left Column */}
                    <div className="md:col-span-4 relative">
                        <div className="sticky top-32 flex flex-col gap-8 pb-20">
                            <div>
                                <h2 className="text-3xl font-bold mb-8 text-brand-text-main">
                                    Por qué elegirnos
                                </h2>
                                <nav className="flex flex-col gap-6 border-l-2 border-brand-border/20 pl-6">
                                    {features.map((feature) => (
                                        <button
                                            key={feature.id}
                                            onClick={() => document.getElementById(feature.id)?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
                                            className={cn(
                                                "text-left text-xl transition-all duration-300",
                                                activeFeature === feature.id
                                                    ? "text-brand-text-main font-bold scale-105 origin-left"
                                                    : "text-brand-text-muted/60 font-medium hover:text-brand-text-muted"
                                            )}
                                        >
                                            {feature.title}
                                        </button>
                                    ))}
                                </nav>
                            </div>
                        </div>
                    </div>

                    {/* Scrolling Content - Right Column */}
                    <div className="md:col-span-8 flex flex-col gap-24 md:gap-32 pb-20">
                        {features.map((feature) => (
                            <FeatureItem
                                key={feature.id}
                                feature={feature}
                                setActive={setActiveFeature}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

function FeatureItem({ feature, setActive }: { feature: typeof features[0], setActive: (id: string) => void }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { margin: "-50% 0px -50% 0px" });

    useEffect(() => {
        if (isInView) {
            setActive(feature.id);
        }
    }, [isInView, feature.id, setActive]);

    return (
        <div
            id={feature.id}
            ref={ref}
            className="flex flex-col gap-6 scroll-mt-32"
        >
            <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden shadow-lg bg-brand-bg-secondary">
                <Image
                    src={feature.image}
                    alt={feature.title}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                />
            </div>
            <div className="max-w-xl">
                <h3 className="text-2xl font-bold text-brand-text-main mb-3 md:hidden">
                    {feature.title}
                </h3>
                <p className="text-lg text-brand-text-muted leading-relaxed">
                    {feature.description}
                </p>
            </div>
        </div>
    );
}
