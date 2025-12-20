"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface ButtonProps extends HTMLMotionProps<"button"> {
    children: ReactNode;
    variant?: "primary" | "secondary" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
    className?: string;
}

export function Button({
    children,
    variant = "primary",
    size = "md",
    className,
    ...props
}: ButtonProps) {
    const variants = {
        primary:
            "bg-brand-text-main text-brand-bg-main border-transparent hover:opacity-90",
        secondary:
            "bg-brand-bg-secondary/30 text-brand-text-main border-transparent hover:bg-brand-bg-secondary/50",
        outline:
            "bg-transparent border-brand-border text-brand-text-main hover:bg-brand-bg-secondary/30",
        ghost:
            "bg-transparent text-brand-text-muted hover:text-brand-text-main shadow-none",
    };

    const sizes = {
        sm: "px-4 py-2 text-sm",
        md: "px-6 py-3 text-base",
        lg: "px-8 py-4 text-lg",
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className={cn(
                "rounded-full font-medium transition-all duration-300 ease-in-out flex items-center justify-center gap-2 border cursor-pointer",
                variants[variant],
                sizes[size],
                className
            )}
            {...props}
        >
            {children}
        </motion.button>
    );
}
