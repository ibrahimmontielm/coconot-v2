import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { CheckCircle } from "lucide-react";

export default function BusinessPage() {
    return (
        <div className="container mx-auto px-4 py-16 max-w-5xl">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-6xl font-bold mb-6">Encuentra a tu partner ideal.</h1>
                <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-8">
                    Deja de adivinar. Te conectamos con agencias verificadas que se ajustan a tu presupuesto y necesidades.
                </p>
                <Link href="/agencias">
                    <Button size="lg" className="bg-black text-white px-8 h-14 text-lg hover:bg-gray-800 shadow-xl">
                        Explorar Agencias
                    </Button>
                </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
                <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
                    <CheckCircle className="text-green-500 mb-4" size={32} />
                    <h3 className="text-xl font-bold mb-2">100% Verificadas</h3>
                    <p className="text-gray-500">Revisamos portafolio, RFC y clientes pasados de cada agencia.</p>
                </div>
                <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
                    <CheckCircle className="text-green-500 mb-4" size={32} />
                    <h3 className="text-xl font-bold mb-2">Sin Comisiones Ocultas</h3>
                    <p className="text-gray-500">Tratas directo con la agencia. Nosotros solo hacemos la intro.</p>
                </div>
                <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
                    <CheckCircle className="text-green-500 mb-4" size={32} />
                    <h3 className="text-xl font-bold mb-2">Soporte Concierge</h3>
                    <p className="text-gray-500">Te ayudamos a definir tu brief si no sabes por dónde empezar.</p>
                </div>
            </div>
        </div>
    )
}
