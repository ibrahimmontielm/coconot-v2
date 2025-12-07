"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ContactModal } from "@/components/agencies/ContactModal";

export function ContactButton({ agencyName }: { agencyName: string }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <Button onClick={() => setIsOpen(true)} size="lg" className="w-full font-bold shadow-orange-500/20">
                Solicitar Contacto
            </Button>
            <ContactModal
                agencyName={agencyName}
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
            />
        </>
    );
}
