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
            "bg-gradient-to-r from-orange-500 to-purple-600 text-white shadow-lg shadow-orange-500/20 border-transparent",
        secondary: "bg-gray-100 text-gray-900 border-transparent hover:bg-gray-200",
        outline: "bg-transparent border-gray-200 text-gray-900 hover:bg-gray-50",
        ghost: "bg-transparent text-gray-600 hover:text-gray-900 shadow-none",
    };

    const sizes = {
        sm: "px-4 py-2 text-sm",
        md: "px-6 py-3 text-base",
        lg: "px-8 py-4 text-lg",
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(
                "rounded-full font-medium transition-colors duration-200 flex items-center justify-center gap-2 border cursor-pointer",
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
