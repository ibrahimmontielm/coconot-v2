"use client";

import { motion } from "framer-motion";

export function Footer() {
    return (
        <div className="w-full bg-brand-text-main relative z-10 border-t border-brand-border/20">
            <div className="max-w-5xl mx-auto px-4 pt-20 pb-10">
                {/* Footer Title "Coconot." with Scroll Reveal - Re-triggers on scroll */}
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-[5rem] md:text-[8rem] font-bold tracking-tighter text-brand-bg-main leading-none mb-12"
                >
                    Coconot.
                </motion.h2>

                <footer className="w-full py-8 border-t border-brand-border/20 mt-8 bg-transparent">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="text-sm text-brand-bg-secondary/60">
                            © {new Date().getFullYear()} Coconot Inc. All rights reserved.
                        </div>
                        <div className="flex gap-6 text-sm font-medium text-brand-bg-secondary">
                            <a href="#" className="hover:text-brand-bg-main transition-colors">Privacy</a>
                            <a href="#" className="hover:text-brand-bg-main transition-colors">Terms</a>
                            <a href="#" className="hover:text-brand-bg-main transition-colors">Twitter</a>
                        </div>
                    </div>
                </footer>
            </div>
        </div>
    );
}
