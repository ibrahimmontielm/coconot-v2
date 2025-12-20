import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { CheckCircle } from "lucide-react";

export default function BusinessPage() {
    return (
        <div className="container mx-auto px-4 py-16 max-w-5xl">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-6xl font-bold mb-6 text-brand-text-main">Encuentra a tu partner ideal.</h1>
                <p className="text-xl text-brand-text-muted max-w-2xl mx-auto mb-8">
                    Deja de adivinar. Te conectamos con agencias verificadas que se ajustan a tu presupuesto y necesidades.
                </p>
                <Link href="/agencias">
                    <Button variant="primary" size="lg" className="px-8 h-14 text-lg shadow-xl">
                        Explorar Agencias
                    </Button>
                </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
                <div className="p-6 bg-brand-bg-secondary rounded-2xl border border-brand-border/20 shadow-sm transition-all duration-300 hover:shadow-md">
                    <CheckCircle className="text-brand-neutral-light mb-4" size={32} />
                    <h3 className="text-xl font-bold mb-2 text-brand-text-main">100% Verificadas</h3>
                    <p className="text-brand-text-muted">Revisamos portafolio, RFC y clientes pasados de cada agencia.</p>
                </div>
                <div className="p-6 bg-brand-bg-secondary rounded-2xl border border-brand-border/20 shadow-sm transition-all duration-300 hover:shadow-md">
                    <CheckCircle className="text-brand-neutral-light mb-4" size={32} />
                    <h3 className="text-xl font-bold mb-2 text-brand-text-main">Sin Comisiones Ocultas</h3>
                    <p className="text-brand-text-muted">Tratas directo con la agencia. Nosotros solo hacemos la intro.</p>
                </div>
                <div className="p-6 bg-brand-bg-secondary rounded-2xl border border-brand-border/20 shadow-sm transition-all duration-300 hover:shadow-md">
                    <CheckCircle className="text-brand-neutral-light mb-4" size={32} />
                    <h3 className="text-xl font-bold mb-2 text-brand-text-main">Soporte Concierge</h3>
                    <p className="text-brand-text-muted">Te ayudamos a definir tu brief si no sabes por dónde empezar.</p>
                </div>
            </div>
        </div>
    )
}
