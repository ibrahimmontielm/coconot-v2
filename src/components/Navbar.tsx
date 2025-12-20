"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { CtaButton } from "@/components/ui/CtaButton";
import { Home, Info, HelpCircle, Menu, X } from "lucide-react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { useState, useLayoutEffect } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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
        <>
            <motion.div
                className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4"
                suppressHydrationWarning
            >
                <motion.nav
                    animate={{
                        backgroundColor: scrolled ? "rgba(229, 222, 210, 0.7)" : "rgba(247, 246, 242, 0)",
                        backdropFilter: scrolled ? "blur(16px)" : "blur(0px)",
                        borderColor: scrolled ? "rgba(163, 147, 130, 0.3)" : "transparent",
                        width: scrolled ? "90%" : "80%", // Subtle width change/pill effect
                        maxWidth: "64rem", // max-w-5xl approx
                    }}
                    transition={{ duration: 0.5 }}
                    className={cn(
                        "rounded-full flex items-center justify-between px-6 py-2 transition-all duration-500 border border-transparent",
                        scrolled && "shadow-sm border-brand-bg-main/20"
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

                    {/* Center: Links (Desktop) */}
                    <div className="hidden md:flex items-center gap-8 absolute left-1/2 transform -translate-x-1/2">
                        <Link href="/" className="text-sm font-medium text-brand-text-muted hover:text-brand-text-main transition-colors duration-300">Home</Link>
                        <Link href="/about" className="text-sm font-medium text-brand-text-muted hover:text-brand-text-main transition-colors duration-300">About</Link>
                    </div>

                    {/* Right: Buttons (Desktop) */}
                    <div className="hidden md:flex items-center gap-3 flex-shrink-0">
                        <CtaButton href="/agencias" size="sm">
                            Agencias
                        </CtaButton>
                        <CtaButton href="/negocios" size="sm">
                            Negocios
                        </CtaButton>
                    </div>

                    {/* Right: Hamburger (Mobile) */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsMobileMenuOpen(true)}
                            className="text-brand-text-main p-1 hover:opacity-70 transition-opacity"
                        >
                            <Menu size={24} />
                        </button>
                    </div>
                </motion.nav>
            </motion.div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="fixed inset-0 bg-brand-text-main/40 backdrop-blur-sm z-[60]"
                        />

                        {/* Sidebar */}
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="fixed top-0 right-0 h-full w-[85%] max-w-sm bg-brand-bg-main shadow-2xl z-[70] p-8 flex flex-col"
                        >
                            {/* Header: Close Button */}
                            <div className="flex justify-end mb-12">
                                <button
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="p-2 text-brand-text-main hover:bg-brand-text-main/5 rounded-full transition-colors"
                                >
                                    <X size={32} className="text-brand-text-main" />
                                </button>
                            </div>

                            {/* Links */}
                            <div className="flex flex-col gap-6 mb-12">
                                <MobileNavLink href="/" onClick={() => setIsMobileMenuOpen(false)}>Home</MobileNavLink>
                                <MobileNavLink href="/about" onClick={() => setIsMobileMenuOpen(false)}>About</MobileNavLink>
                                {/* <MobileNavLink href="/how-it-works" onClick={() => setIsMobileMenuOpen(false)}>How it works?</MobileNavLink> */}
                            </div>


                            {/* Buttons */}
                            <div className="flex flex-col gap-4 mt-auto">
                                <Link href="/agencias" onClick={() => setIsMobileMenuOpen(false)}>
                                    <Button className="w-full text-lg h-12" variant="primary">
                                        Agencias
                                    </Button>
                                </Link>
                                <Link href="/negocios" onClick={() => setIsMobileMenuOpen(false)}>
                                    <Button variant="outline" className="w-full text-lg h-12">
                                        Negocios
                                    </Button>
                                </Link>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}

function NavLink({ href, children, icon }: { href: string; children: React.ReactNode; icon?: React.ReactNode }) {
    return (
        <Link href={href}>
            <Button variant="ghost" size="sm" className="text-brand-text-muted hover:text-brand-text-main font-medium gap-2 transition-all duration-300">
                {icon}
                {children}
            </Button>
        </Link>
    );
}

function MobileNavLink({ href, onClick, children }: { href: string; onClick: () => void; children: React.ReactNode }) {
    return (
        <Link
            href={href}
            onClick={onClick}
            className="text-3xl font-bold text-brand-text-main hover:text-brand-text-muted transition-colors"
        >
            {children}
        </Link>
    );
}
