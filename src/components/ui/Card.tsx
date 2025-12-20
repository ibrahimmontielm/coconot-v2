import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface CardProps {
    children: ReactNode;
    className?: string;
    onClick?: () => void;
}

export function Card({ children, className, onClick }: CardProps) {
    return (
        <div
            onClick={onClick}
            className={cn(
                "bg-brand-bg-secondary rounded-2xl border border-brand-border/20 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md",
                className
            )}
        >
            {children}
        </div>
    );
}
