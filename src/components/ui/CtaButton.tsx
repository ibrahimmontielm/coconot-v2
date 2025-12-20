import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";
import Link from "next/link";

interface CtaButtonProps {
    children: ReactNode;
    href?: string;
    onClick?: () => void;
    className?: string;
    size?: "sm" | "md" | "lg";
}

export function CtaButton({ children, href, onClick, className, size = "md" }: CtaButtonProps) {
    const Component = (
        <Button
            onClick={onClick}
            variant="ghost"
            className={cn(
                "relative overflow-hidden rounded-full transition-all duration-500 group border-2 border-transparent",
                // Base Styles: Brand Colors
                "text-brand-text-muted bg-brand-bg-main hover:text-brand-bg-main",
                // Hover Styles: Brand Gradient (Light Beige -> Dark Brown)
                "hover:bg-gradient-to-br hover:from-[#A39382] hover:to-[#685D54]",
                "shadow-sm hover:shadow-lg hover:shadow-[#685D54]/20 hover:scale-[1.02]",
                size === "sm" && "px-6 py-2 text-sm",
                size === "md" && "px-8 py-3 text-base",
                size === "lg" && "px-10 py-4 text-lg font-medium",
                className
            )}
        >
            <span className="relative z-10">{children}</span>
        </Button>
    );

    if (href) {
        return <Link href={href}>{Component}</Link>;
    }

    return Component;
}
