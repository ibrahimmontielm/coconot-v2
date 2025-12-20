"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import Link from "next/link"; // Added import for CTA buttons
import { CtaButton } from "@/components/ui/CtaButton"; // Added unified CtaButton
import { FeatureBlock } from "@/components/common/FeatureBlock";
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

export default function Home() {
  const { scrollY } = useScroll();

  return (
    <div className="flex flex-col w-full bg-brand-bg-main">
      <HeroSection scrollY={scrollY} />
      <ValuePropositionSection />
      <FeatureBlock />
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
          <h1 className="text-4xl md:text-7xl font-bold tracking-tight text-brand-text-main leading-[1.1] mb-8">
            Unimos marcas con <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A39382] to-[#685D54]">
              Agencias de Marketing
            </span>{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A39382] to-[#685D54]">
              verificadas.
            </span>
          </h1>
          <p className="mt-4 text-xl text-brand-text-muted font-light mb-10 max-w-2xl mx-auto">
            La plataforma premium para encontrar el talento creativo que tu empresa necesita.
          </p>

          {/* CTA Buttons restaurados */}
          <div className="flex items-center justify-center gap-4">
            <Link href="/registro">
              <Button
                size="lg"
                className="px-8 h-12 text-base cursor-pointer bg-[#F7F6F2] text-[#232323] border border-[#E5DED2] shadow-[0_10px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] hover:bg-gradient-to-r hover:from-[#A39382] hover:to-[#685D54] hover:text-[#F7F6F2] hover:shadow-xl transition-all duration-300"
              >
                Soy Agencia
              </Button>
            </Link>
            <Button
              size="lg"
              className="px-8 h-12 text-base cursor-pointer bg-[#F7F6F2] text-[#232323] border border-[#E5DED2] shadow-[0_10px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] hover:bg-gradient-to-r hover:from-[#A39382] hover:to-[#685D54] hover:text-[#F7F6F2] hover:shadow-xl transition-all duration-300"
            >
              Soy Negocio
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Las tarjetas siguen con posicionamiento absoluto, creando el efecto "Donut" */}
      <OrbitalCards />
    </section>
  );
}

function OrbitalCards() {
  const [radius, setRadius] = useState(550);
  const [containerSize, setContainerSize] = useState(1200);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const updateDimensions = () => {
      const width = window.innerWidth;
      const isMob = width < 768;
      setIsMobile(isMob);

      // Fluid radius calculation (Linear interpolation)
      // Mobile (375px) -> 190px radius
      // Desktop (1200px) -> 550px radius
      const minRadius = 190;
      const maxRadius = 550;
      const minWidth = 375;
      const maxWidth = 1200;

      let fluidRadius = minRadius + (width - minWidth) * (maxRadius - minRadius) / (maxWidth - minWidth);
      fluidRadius = Math.max(minRadius, Math.min(maxRadius, fluidRadius));

      setRadius(fluidRadius);
      // Container size should be slightly larger than the orbit to accommodate card dimensions
      setContainerSize(Math.max(width, fluidRadius * 2.5));
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  return (
    // Centered exactly in the viewport
    <div
      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0"
      style={{ width: containerSize, height: containerSize }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        className="relative w-full h-full"
      >
        {CARDS.map((src, index) => {
          const angle = (index * 360) / CARDS.length;
          return (
            <CardItem
              key={index}
              src={src}
              angle={angle}
              radius={radius}
              index={index}
              total={CARDS.length}
              isMobile={isMobile}
            />
          );
        })}
      </motion.div>
    </div>
  );
}

function CardItem({ src, angle, radius, index, total, isMobile }: { src: string; angle: number; radius: number; index: number; total: number; isMobile: boolean }) {
  const rad = (angle * Math.PI) / 180;
  const x = Math.cos(rad) * radius;
  const y = Math.sin(rad) * radius;

  // Dynamic offset based on a percentage of current card sizes to keep them centered on the orbit path
  // Card is 80x120 on mobile, 140x220 on desktop
  const offsetX = isMobile ? 40 : 70;
  const offsetY = isMobile ? 60 : 110;

  return (
    <motion.div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        x: x - offsetX,
        y: y - offsetY,
      }}
      className="w-[80px] h-[120px] md:w-[140px] md:h-[220px]"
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
            className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden border-[3px] border-brand-bg-main/80 bg-brand-bg-secondary shadow-xl"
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

// Removed unused FeaturesSection



