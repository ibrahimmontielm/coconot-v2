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
            variant="ghost" // Base is ghost/transparent
            className={cn(
                "relative overflow-hidden rounded-full transition-all duration-500 group border-2 border-transparent",
                // Base Styles: Gray Text, Page BG Color
                "text-gray-700 bg-[#F9F9F7] hover:text-white",
                // Hover Styles: Gradient BG (Orange -> Purple)
                // We use :before or direct hover classes. Since Button might have its own styles, we force override.
                "hover:bg-gradient-to-r hover:from-orange-400 hover:to-purple-500",
                "shadow-md hover:shadow-xl hover:shadow-orange-500/30 hover:scale-[1.02]", // Unified Strong Shadow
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
