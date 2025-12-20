"use client";

import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";

export function ValuePropositionSection() {
    return (
        <section className="relative w-full py-24 md:py-32 bg-brand-bg-secondary overflow-hidden flex items-center justify-center">
            {/* Background Animation (Infinite Particle Mesh) */}
            <ParticleMeshBackground />

            <div className="container mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
                {/* Left Column (Label) - Also made repeatable for consistency */}
                <div className="md:col-span-4 flex flex-col justify-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-sm md:text-base font-medium tracking-widest text-brand-text-muted/60 uppercase leading-relaxed"
                    >
                        <span className="block mb-1">___</span>
                        MARKETING PARA TU
                        <br />
                        NEGOCIO/EMPRESA
                    </motion.div>
                </div>

                {/* Right Column (Headline) - Repeats on every entry */}
                <div className="md:col-span-8">
                    <motion.h2
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, margin: "-10%" }} // Triggers when 10% in view, repeats on exit/entry
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-text-main leading-[1.1] tracking-tight"
                    >
                        Encuentra servicios de branding,{" "}
                        <span className="text-brand-text-main">creación de contenido</span>, gestión de redes,
                        publicidad, páginas web y más +{" "}
                        <span className="text-brand-text-muted italic font-serif">en un solo lugar.</span>
                    </motion.h2>
                </div>
            </div>
        </section>
    );
}

function ParticleMeshBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);
        let animationFrameId: number;

        const particles: Particle[] = [];
        const particleCount = 45; // Increased slightly for density
        const connectionDistance = 160;

        class Particle {
            x: number;
            y: number;
            vx: number;
            vy: number;
            size: number;

            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                // Continuous, organic movement (infinite)
                this.vx = (Math.random() - 0.5) * 0.4;
                this.vy = (Math.random() - 0.5) * 0.4;
                this.size = Math.random() * 2 + 1;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                // Wrap around screen for infinite continuity without resetting
                if (this.x < 0) this.x = width;
                if (this.x > width) this.x = 0;
                if (this.y < 0) this.y = height;
                if (this.y > height) this.y = 0;
            }

            draw() {
                if (!ctx) return;
                ctx.fillStyle = "rgba(160, 160, 180, 0.2)";
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        // Initialize particles
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        function animate() {
            if (!ctx || !canvas) return;
            ctx.clearRect(0, 0, width, height);

            particles.forEach((p, index) => {
                p.update();
                p.draw();

                // Draw connections
                for (let j = index + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p.x - p2.x;
                    const dy = p.y - p2.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < connectionDistance) {
                        const opacity = 1 - distance / connectionDistance;
                        ctx.strokeStyle = `rgba(163, 147, 130, ${opacity * 0.2})`; // Brand Beige Tint
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.stroke();
                    }
                }
            });

            animationFrameId = requestAnimationFrame(animate);
        }

        animate();

        const handleResize = () => {
            if (!canvas) return;
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none opacity-60"
        />
    );
}
