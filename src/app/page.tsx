"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import Link from "next/link"; // Added import for CTA buttons
import { CtaButton } from "@/components/ui/CtaButton"; // Added unified CtaButton
import { ValuePropositionSection } from "@/components/ValuePropositionSection";

// 1. FIXED: Removed the broken 404 URL (1605647616113) and ensured 8 valid items
const CARDS = [
  "/images/carrusel1.png",
  "/images/carrusel2.png",
  "/images/carrusel3.png",
  "/images/carrusel4.png",
  "/images/carrusel5.png",
  "/images/carrusel6.png",
  "/images/carrusel7.png",
  "/images/carrusel8.png",
];

const FEATURES = [
  {
    title: "Verificación Rigurosa",
    description: "Cada agencia en nuestra plataforma pasa por un proceso de verificación manual para asegurar calidad y confianza.",
    image: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&q=80&w=600",
  },
  {
    title: "Conexión Directa",
    description: "Sin intermediarios. Contacta directamente a los tomadores de decisiones de las agencias que te interesan.",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=600",
  },
  {
    title: "Portfolio Validado",
    description: "Explora casos de éxito reales y comprobados. Lo que ves es lo que obtienes.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600",
  },
];

export default function Home() {
  const { scrollY } = useScroll();

  return (
    <div className="flex flex-col w-full bg-[#F9F9F7]">
      <HeroSection scrollY={scrollY} />
      <ValuePropositionSection />
      <FeaturesSection />
    </div>
  );
}

// HeroSection updated for strict centering and donut orbit
// HeroSection updated for strict centering and donut orbit
// HeroSection updated for strict centering and donut orbit
function HeroSection({ scrollY }: { scrollY: any }) {
  const contentOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const contentY = useTransform(scrollY, [0, 300], [0, -50]);

  return (
    // Estructura de Centrado Absoluto
    <section className="relative min-h-screen w-full overflow-hidden perspective-1000">
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        // POSICIONAMIENTO ABSOLUTO FORZADO
        className="z-10 text-center px-4 max-w-4xl mx-auto absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full pointer-events-none"
      >
        <div className="pointer-events-auto"> {/* Inner div to re-enable pointer events for buttons */}
          <h1 className="text-4xl md:text-7xl font-bold tracking-tight text-gray-900 leading-[1.1] mb-8">
            Unimos marcas con <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-purple-600">
              Agencias de Marketing
            </span>{" "}
            verificadas.
          </h1>
          <p className="mt-4 text-xl text-gray-600 font-light mb-10 max-w-2xl mx-auto">
            La plataforma premium para encontrar el talento creativo que tu empresa necesita.
          </p>

          {/* CTA Buttons restaurados */}
          <div className="flex items-center justify-center gap-4">
            <Link href="/registro">
              <CtaButton size="lg" className="px-8 h-12 text-base shadow-lg cursor-pointer">
                Soy Agencia
              </CtaButton>
            </Link>
            <CtaButton size="lg" className="px-8 h-12 text-base bg-white/50 backdrop-blur-sm border border-gray-200">
              Soy Negocio
            </CtaButton>
          </div>
        </div>
      </motion.div>

      {/* Las tarjetas siguen con posicionamiento absoluto, creando el efecto "Donut" */}
      <OrbitalCards />
    </section>
  );
}

function OrbitalCards() {
  return (
    // Centered exactly in the viewport
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] pointer-events-none z-0">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        className="relative w-full h-full"
      >
        {CARDS.map((src, index) => {
          const angle = (index * 360) / CARDS.length;
          // Radius: Very large (550px) to create the empty center "hole" for text
          const radius = 550;

          return (
            <CardItem key={index} src={src} angle={angle} radius={radius} index={index} total={CARDS.length} />
          );
        })}
      </motion.div>
    </div>
  );
}

function CardItem({ src, angle, radius, index, total }: { src: string; angle: number; radius: number; index: number; total: number }) {
  const rad = (angle * Math.PI) / 180;
  const x = Math.cos(rad) * radius;
  const y = Math.sin(rad) * radius;

  // Wave delay: sequential flip
  return (
    <motion.div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        x: x - 60,
        y: y - 80,
      }}
      className="w-[120px] h-[180px] md:w-[140px] md:h-[220px]"
    >
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        className="w-full h-full"
      >
        {/* 3D Flip Container */}
        <motion.div
          animate={{
            rotateY: [0, 180, 180, 360],
          }}
          transition={{
            duration: 12, // Long cycle
            repeat: Infinity,
            ease: "easeInOut",
            times: [0, 0.1, 0.5, 0.6], // fast flip (10%), hold (40%), flip back (10%), hold (40%)
            delay: index * 0.8 // Sequential delay
          }}
          className="w-full h-full relative perspective-500"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Front Face: Image + Button */}
          <div
            className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden border-[3px] border-white/80 bg-gray-200 shadow-xl"
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(0deg)",
            }}
          >
            {/* 1. Imagen cubriendo el 100% */}
            <Image src={src} alt="Portfolio" fill className="object-cover" />

            {/* Button Logic: Explicitly HERE in Front Face */}
            {/*<div className="absolute inset-0 flex items-end justify-center z-20 pb-4">
              <CtaButton size="sm" className="w-[80%] mx-auto px-2 py-1 text-xs h-8 border-white/20 bg-white/20 backdrop-blur-sm text-white hover:bg-white hover:text-black shadow-lg">
                Ver
              </CtaButton>
            </div>*/}
          </div>

          {/* Back Face: Image Only (Pure Mirror) */}
          <div
            className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden shadow-xl" // Se eliminó el borde y bg-gray-200 para el back face
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)", // Explicitly mirrored
            }}
          >
            {/* SÓLO la Imagen. */}
            <Image src={src} alt="Portfolio" fill className="object-cover" />
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function FeaturesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section ref={containerRef} className="relative h-[300vh] bg-[#F9F9F7]">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 h-full items-center">

          {/* Static Left Column */}
          <div className="flex flex-col justify-center h-full relative z-10 p-8">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900 leading-tight">
              Transformando la <br /> industria creativa.
            </h2>
            <p className="text-xl text-gray-500 max-w-md leading-relaxed">
              Descubre cómo Coconot está redefiniendo la manera en que las empresas contratan servicios de marketing.
            </p>
          </div>

          {/* Scrolling Right Column (Visuals) */}
          <div className="h-full flex items-center justify-center relative">
            <div className="relative w-full max-w-md h-[500px] overflow-hidden rounded-[2.5rem] shadow-2xl bg-gray-50 border border-gray-100">
              <div className="absolute inset-0 bg-gray-100/50" />
              <motion.div
                style={{
                  y: useTransform(scrollYProgress, [0, 1], ["0%", "-66.66%"])
                }}
                className="absolute top-0 left-0 w-full h-[300%] flex flex-col"
              >
                {FEATURES.map((feature, i) => (
                  <div key={i} className="w-full h-1/3 flex flex-col relative p-4">
                    <div className="relative w-full h-full rounded-3xl overflow-hidden group">
                      <Image
                        src={feature.image}
                        alt={feature.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-8 text-white">
                        <h3 className="text-2xl font-bold mb-2">{feature.title}</h3>
                        <p className="text-base text-gray-200 opacity-90 leading-snug">{feature.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}


