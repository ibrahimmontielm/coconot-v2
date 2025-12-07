"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import Link from "next/link";
import Image from "next/image";

const heroImages = [
    "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600",
];

export function Hero() {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const y2 = useTransform(scrollY, [0, 500], [0, -150]);
    const y3 = useTransform(scrollY, [0, 500], [0, 100]);

    const opacity = useTransform(scrollY, [0, 300], [1, 0]);
    const scale = useTransform(scrollY, [0, 300], [1, 0.95]);

    return (
        <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden pb-20">

            {/* Background Gradient Blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-orange-200/30 to-purple-200/30 rounded-full blur-[120px] -z-10" />

            <motion.div
                style={{ opacity, scale }}
                className="container mx-auto px-4 z-10 flex flex-col items-center text-center mb-16"
            >
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 max-w-4xl mb-6 leading-[1.1]"
                >
                    Unimos marcas con Agencias de Marketing <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-purple-600">verificadas.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="text-xl md:text-2xl text-gray-500 max-w-2xl mb-10"
                >
                    Encuentra el socio creativo ideal para tu proyecto en minutos, no en semanas.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex flex-col sm:flex-row gap-4"
                >
                    <Link href="/agencias">
                        <Button size="lg" className="text-lg px-8">
                            Soy Agencia
                        </Button>
                    </Link>
                    <Link href="/negocios">
                        <Button variant="secondary" size="lg" className="text-lg px-8">
                            Soy Negocio / Empresa
                        </Button>
                    </Link>
                </motion.div>
            </motion.div>

            {/* 3D Floating Cards Container */}
            <div className="relative w-full max-w-5xl h-[400px] md:h-[500px] flex items-center justify-center mt-8 perspective-1000">

                {/* Left Card */}
                <motion.div
                    style={{ y: y1 }}
                    animate={{ y: [-10, 10, -10] }}
                    transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                    className="absolute left-4 md:left-20 top-10 w-48 md:w-64 aspect-[9/16] z-0 -rotate-6"
                >
                    <HeroCard src={heroImages[0]} delay={0.1} />
                </motion.div>

                {/* Center Card (Main) */}
                <motion.div
                    style={{ y: y2 }}
                    animate={{ y: [15, -15, 15] }}
                    transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
                    className="absolute z-10 w-56 md:w-72 aspect-[9/16] shadow-2xl"
                >
                    <HeroCard src={heroImages[1]} delay={0.2} priority />
                </motion.div>

                {/* Right Card */}
                <motion.div
                    style={{ y: y3 }}
                    animate={{ y: [-12, 12, -12] }}
                    transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut" }}
                    className="absolute right-4 md:right-20 top-20 w-48 md:w-64 aspect-[9/16] z-0 rotate-6"
                >
                    <HeroCard src={heroImages[2]} delay={0.3} />
                </motion.div>
            </div>

        </section>
    );
}

function HeroCard({ src, delay, priority = false }: { src: string; delay: number, priority?: boolean }) {
    return (
        <Card className="w-full h-full p-2 bg-white/50 backdrop-blur-md border border-white/40 shadow-xl overflow-hidden group">
            <div className="relative w-full h-full rounded-xl overflow-hidden">
                <Image
                    src={src}
                    alt="Agency Work"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    priority={priority}
                />
            </div>
        </Card>
    )
}
