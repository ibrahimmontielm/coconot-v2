"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

// --- Assets ---
const PRISM_IMAGES = [
    "/images/prisma1.png", // Face 1
    "/images/prisma2.png", // Face 2
    "/images/prisma3.png", // Face 3
    "/images/prisma4.png", // Face 4
];

const PROCESS_STEPS = [
    {
        id: "step-1",
        title: "01. Cuéntanos qué necesita tu negocio",
        description: "Define tus objetivos, presupuesto y el tipo de partner que estás buscando.",
        image: "https://images.unsplash.com/photo-1595123550441-d377e017de6a?auto=format&fit=crop&q=80&w=800", // Lemon
    },
    {
        id: "step-2",
        title: "02. Seleccionamos agencias verificadas",
        description: "Nuestra red curada garantiza calidad. Filtramos y te presentamos solo las mejores opciones.",
        image: "https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&q=80&w=800", // Cherries
    },
    {
        id: "step-3",
        title: "03. Te conectamos directamente",
        description: "Sin intermediarios, sin comisiones ocultas. Trato directo con tu nuevo equipo de marketing.",
        image: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&q=80&w=800", // Orange slices
    },
];

export default function AboutPage() {
    return (
        <div className="bg-brand-bg-main min-h-screen">
            <HeroPrismSection />
            <ProcessSection />
            <div className="h-screen flex items-center justify-center bg-brand-text-main text-brand-bg-main">
                <div className="text-center">
                    <h2 className="text-4xl font-bold mb-8">¿Listo para empezar?</h2>
                    <div className="flex gap-4 justify-center">
                        <Link href="/registro">
                            <Button
                                variant="outline"
                                className="text-brand-bg-main border-brand-bg-main/30 hover:bg-brand-bg-main/10"
                            >
                                Soy Agencia
                            </Button>
                        </Link>
                        <Link href="/">
                            <Button
                                variant="outline"
                                className="text-brand-bg-main border-brand-bg-main/30 hover:bg-brand-bg-main/10"
                            >
                                Soy Negocio
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

// --- Hero Prism Component ---

function HeroPrismSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [geometry, setGeometry] = useState({ tz: '10rem', perspective: '1000px' });

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 768) {
                setGeometry({ tz: '8rem', perspective: '800px' });
            } else {
                setGeometry({ tz: '10rem', perspective: '1000px' });
            }
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    // Rotation: 0 to 360 degrees over the scroll duration (Horizontal - Y Axis)
    // We add a spring for smoothness
    const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
    const rotateY = useTransform(smoothProgress, [0, 1], [0, 360]);

    // Prism Scale: Start smaller (behind visually) and grow
    const prismScale = useTransform(smoothProgress, [0, 1], [0.6, 1.2]);

    // Fade out at the very end
    const opacity = useTransform(scrollYProgress, [0.85, 1], [1, 0]);
    const scale = useTransform(scrollYProgress, [0.85, 1], [1, 0.8]);

    return (
        <div ref={containerRef} className="h-[400vh] relative z-10 bg-brand-bg-main">
            <div
                className="sticky top-0 h-screen overflow-hidden flex items-center justify-center transition-all duration-700 ease-in-out"
                style={{ perspective: geometry.perspective }}
            >
                <motion.div style={{ opacity, scale }} className="relative w-full h-full flex items-center justify-center">

                    {/* Fixed Text Layer - FRONT (z-20) */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none">
                        <h1 className="text-6xl md:text-9xl font-bold tracking-tighter text-center text-brand-text-main drop-shadow-sm">
                            About us
                        </h1>
                        <p className="text-xl md:text-2xl mt-4 max-w-lg text-center font-light text-brand-text-muted drop-shadow-sm">
                            Unimos marcas con Agencias de Marketing verificadas.
                        </p>
                    </div>

                    {/* 3D Prism Layer - BACK (z-10) */}
                    <div className="relative w-64 h-96 md:w-80 md:h-[32rem] [transform-style:preserve-3d] z-10">
                        <motion.div
                            style={{ rotateY, scale: prismScale }}
                            className="w-full h-full [transform-style:preserve-3d] relative"
                        >
                            {PRISM_IMAGES.map((src, index) => {
                                // Calculate position for each face of a cube/prism
                                // 4 faces around the Y axis (Horizontal)
                                const rotation = index * 90;
                                // const translateZ = "12rem"; // Half of 24rem (w-96 approx)

                                return (
                                    <div
                                        key={index}
                                        className="absolute inset-0 bg-brand-bg-secondary backface-hidden border border-brand-border/20 shadow-xl"
                                        style={{
                                            transform: `rotateY(${rotation}deg) translateZ(${geometry.tz})`,
                                        }}
                                    >
                                        <div className="relative w-full h-full">
                                            <Image
                                                src={src}
                                                alt={`Prism face ${index}`}
                                                fill
                                                className="object-cover opacity-90"
                                            />
                                            {/* Light Overlay for depth */}
                                            <div className="absolute inset-0 bg-black/10 transition-opacity duration-300 hover:bg-black/0" />
                                        </div>
                                    </div>
                                );
                            })}
                        </motion.div>
                    </div>

                </motion.div>
            </div>
        </div>
    );
}

// --- Process Section Component ---

function ProcessSection() {
    // We map scroll position to determine which 'step' is active
    const [activeStep, setActiveStep] = useState(0);

    return (
        <div className="relative bg-white">
            <div className="flex flex-col md:flex-row">

                {/* Left Column: Sticky Text */}
                <div className="w-full md:w-1/2 h-[50vh] md:h-screen sticky top-0 flex items-center justify-center p-8 bg-brand-bg-main md:bg-brand-bg-main z-10">
                    <div className="max-w-md w-full relative h-40">
                        {PROCESS_STEPS.map((step, index) => (
                            <motion.div
                                key={step.id}
                                className="absolute top-0 left-0 w-full"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{
                                    opacity: activeStep === index ? 1 : 0,
                                    y: activeStep === index ? 0 : (activeStep > index ? -20 : 20),
                                    pointerEvents: activeStep === index ? "auto" : "none"
                                }}
                                transition={{ duration: 0.5 }}
                            >
                                <h3 className="text-3xl md:text-4xl font-bold text-brand-text-main mb-4">
                                    {step.title}
                                </h3>
                                <p className="text-lg text-brand-text-muted leading-relaxed">
                                    {step.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Right Column: Scrollable Images */}
                <div className="w-full md:w-1/2">
                    {PROCESS_STEPS.map((step, index) => (
                        <ProcessImageStep
                            key={step.id}
                            step={step}
                            index={index}
                            onInView={() => setActiveStep(index)}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

function ProcessImageStep({ step, index, onInView }: { step: any, index: number, onInView: () => void }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { margin: "-50% 0px -50% 0px" });

    useEffect(() => {
        if (isInView) {
            onInView();
        }
    }, [isInView, onInView]);

    return (
        <div ref={ref} className="h-screen w-full flex items-center justify-center p-8 bg-brand-bg-main border-l border-brand-border/20">
            <div className="relative w-full max-w-md aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-700"
                />
            </div>
        </div>
    );
}
