"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { CtaButton } from "@/components/ui/CtaButton";
import { Home, Info, HelpCircle } from "lucide-react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState, useLayoutEffect } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);

    // Use useLayoutEffect to prevent initial flicker by setting state synchronously before paint
    // We also use useMotionValueEvent for subsequent updates
    useLayoutEffect(() => {
        const updateScroll = () => {
            setScrolled(scrollY.get() > 100);
        };
        // Run once on mount
        updateScroll();
        // Subscribe to updates (redundant if useMotionValueEvent handles it, but ensures initial consistency)
        return scrollY.on("change", (latest) => {
            setScrolled(latest > 100);
        });
    }, [scrollY]);

    return (
        <motion.div
            className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4"
            suppressHydrationWarning
        >
            <motion.nav
                animate={{
                    backgroundColor: scrolled ? "rgba(102, 112, 128, 0.6)" : "rgba(102, 112, 128, 0)",
                    backdropFilter: scrolled ? "blur(16px)" : "blur(0px)",
                    borderColor: scrolled ? "rgba(255, 255, 255, 0.3)" : "transparent",
                    width: scrolled ? "90%" : "80%", // Subtle width change/pill effect
                    maxWidth: "64rem", // max-w-5xl approx
                }}
                transition={{ duration: 0.5 }}
                className={cn(
                    "rounded-full flex items-center justify-between px-6 py-2 transition-all duration-500 border border-transparent",
                    scrolled && "shadow-sm border-white/20"
                )}
            >
                {/* Left: Logo */}
                <div className="flex-shrink-0 h-8 flex items-center">
                    <Link href="/">
                        <Image
                            src="/images/logo.png"
                            alt="Coconot Logo"
                            width={120}
                            height={30}
                            priority
                            className="h-full w-auto object-contain"
                        />
                    </Link>
                </div>

                {/* Center: Links */}
                <div className="hidden md:flex items-center gap-8 absolute left-1/2 transform -translate-x-1/2">
                    <Link href="/" className="text-sm font-medium text-gray-700 hover:text-black transition-colors">Home</Link>
                    <Link href="/about" className="text-sm font-medium text-gray-700 hover:text-black transition-colors">About</Link>
                    <Link href="/how-it-works" className="text-sm font-medium text-gray-700 hover:text-black transition-colors">How it works?</Link>
                </div>

                {/* Right: Buttons */}
                <div className="flex items-center gap-3 flex-shrink-0">
                    <CtaButton href="/agencias" size="sm">
                        Agencias
                    </CtaButton>
                    <CtaButton href="/negocios" size="sm">
                        Negocios
                    </CtaButton>
                </div>
            </motion.nav>
        </motion.div>
    );
}

function NavLink({ href, children, icon }: { href: string; children: React.ReactNode; icon?: React.ReactNode }) {
    return (
        <Link href={href}>
            <Button variant="ghost" size="sm" className="text-gray-600 hover:text-black font-medium gap-2">
                {icon}
                {children}
            </Button>
        </Link>
    );
}
