import { agencies } from "@/data/agencies";
import { notFound } from "next/navigation";
import Image from "next/image";
import { BadgeCheck, MapPin, Globe, Wallet } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ContactButton } from "@/components/agencies/ContactButton"; // Client component wrapper for modal

// This is a Server Component
export function generateStaticParams() {
    return agencies.map((agency) => ({
        id: agency.id,
    }));
}

export default async function AgencyDetail({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const agency = agencies.find((a) => a.id === id);

    if (!agency) {
        notFound();
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-5xl">
            {/* Header / Cover */}
            <div className="relative w-full h-[300px] md:h-[400px] rounded-3xl overflow-hidden mb-8 shadow-lg">
                <Image
                    src={agency.image}
                    alt={agency.name}
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                    <div className="text-white">
                        <h1 className="text-3xl md:text-5xl font-bold mb-2 flex items-center gap-2">
                            {agency.name}
                            {agency.isVerified && <BadgeCheck className="text-blue-400 fill-blue-900/30" />}
                        </h1>
                        <div className="flex flex-wrap gap-4 text-sm md:text-base opacity-90">
                            <span className="flex items-center gap-1"><MapPin size={16} /> {agency.location}</span>
                            <span className="flex items-center gap-1"><Wallet size={16} /> {agency.priceRange}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-8">
                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sobre Nosotros</h2>
                        <p className="text-lg text-gray-600 leading-relaxed font-light">
                            {agency.description} <br />
                            <br />
                            Somos expertos en {agency.specialty}. Nuestro enfoque combina creatividad estratégica con ejecución técnica impecable.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Servicios</h2>
                        <div className="flex flex-wrap gap-2">
                            {agency.services.map(service => (
                                <span key={service} className="px-4 py-2 bg-gray-100 rounded-full text-gray-700 font-medium">
                                    {service}
                                </span>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Portafolio Destacado</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {agency.portfolio.map((img, i) => (
                                <div key={i} className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 group">
                                    <Image
                                        src={img}
                                        alt={`Portfolio ${i}`}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Sidebar Sticky */}
                <div className="lg:col-span-1">
                    <div className="sticky top-28 bg-white p-6 rounded-3xl border border-gray-100 shadow-xl">
                        <h3 className="text-xl font-bold mb-2">¿Te interesa trabajar con {agency.name}?</h3>
                        <p className="text-gray-500 mb-6 text-sm">
                            Solicita contacto directo. Nuestro equipo verificará tu proyecto y te conectará con la agencia.
                        </p>

                        <ContactButton agencyName={agency.name} />

                        <div className="mt-6 pt-6 border-t border-gray-100">
                            <p className="text-xs text-gray-400 text-center">
                                🔒 Tus datos están protegidos. La agencia no verá tu contacto hasta que apruebes la solicitud.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
