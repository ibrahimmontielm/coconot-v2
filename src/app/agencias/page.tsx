"use client";

import { Suspense } from "react";
import { Loader2 } from "lucide-react";
import AgenciesContent from "@/components/agencies/AgenciesContent";

export default function AgenciesPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-brand-bg-main flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <Loader2 size={40} className="animate-spin text-brand-text-muted" />
                    <p className="text-brand-text-muted font-medium">Cargando...</p>
                </div>
            </div>
        }>
            <AgenciesContent />
        </Suspense>
    );
}
