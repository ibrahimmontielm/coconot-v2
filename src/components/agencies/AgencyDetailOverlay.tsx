'use client';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Agency } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, CheckCircle2, Globe, Instagram, ExternalLink } from 'lucide-react';
import { useState } from 'react';

interface AgencyDetailOverlayProps {
    agency: Agency | null;
    onClose: () => void;
}

export default function AgencyDetailOverlay({ agency, onClose }: AgencyDetailOverlayProps) {
    if (!agency) return null;


    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', organization: ''
    });
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    agencyName: agency.name, // El nombre de la agencia de interés
                    ...formData,
                }),
            });

            if (response.ok) {
                setStatus('success');
            } else {
                setStatus('error');
            }
        } catch (error) {
            console.error('Fallo en el fetch de la API:', error);
            setStatus('error');
        }
    };

    return (
        <AnimatePresence>
            {/* Fondo Oscuro */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-[#232323]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 md:p-6"
                onClick={onClose}
            >
                {/* Contenido del Modal - Diseño Apple Clean */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="bg-brand-bg-main rounded-3xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col md:flex-row relative border border-brand-border/20"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Botón Cerrar */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 z-20 p-2 bg-brand-text-main/10 hover:bg-brand-text-main/20 rounded-full transition-all duration-300 ease-in-out backdrop-blur-md"
                    >
                        <X size={20} className="text-brand-text-main" />
                    </button>

                    {/* Columna Imagen (Izquierda/Superior) */}
                    <div className="w-full md:w-1/2 h-64 md:h-auto relative bg-brand-bg-secondary">
                        <Image
                            src={agency.image || '/placeholder.png'}
                            alt={agency.name}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#232323]/60 to-transparent md:hidden" />

                        <div className="absolute bottom-4 left-4 md:hidden text-brand-bg-main">
                            <h2 className="text-2xl font-bold">{agency.name}</h2>
                            <p className="flex items-center text-sm opacity-90">
                                <MapPin size={14} className="mr-1" /> {agency.location}
                            </p>
                        </div>
                    </div>

                    {/* Columna Contenido (Derecha/Inferior) */}
                    <div className="w-full md:w-1/2 flex flex-col p-6 md:p-10 overflow-y-auto">

                        {/* Header Desktop */}
                        <div className="hidden md:block mb-6">
                            <h2 className="text-3xl font-bold text-brand-text-main mb-2">{agency.name}</h2>
                            <div className="flex items-center text-brand-text-muted">
                                <MapPin size={16} className="mr-1" />
                                <span>{agency.location}</span>
                                {agency.isVerified && (
                                    <span className="ml-3 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-brand-bg-secondary text-brand-text-muted border border-brand-border/30">
                                        <CheckCircle2 size={12} className="mr-1" /> Verificada
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Descripción y Servicios */}
                        <div className="space-y-6 flex-grow">
                            <div>
                                <h3 className="text-sm font-semibold text-brand-text-main uppercase tracking-wider mb-2">Sobre la Agencia</h3>
                                <p className="text-brand-text-muted leading-relaxed">
                                    {agency.description}
                                </p>
                            </div>

                            <div>
                                <h3 className="text-sm font-semibold text-brand-text-main uppercase tracking-wider mb-2">Servicios Clave</h3>
                                <div className="flex flex-wrap gap-2">
                                    {agency.services.map((service, index) => (
                                        <span
                                            key={index}
                                            className="px-3 py-1.5 bg-brand-bg-secondary/50 text-brand-text-muted border border-brand-border/20 rounded-lg text-sm font-medium"
                                        >
                                            {service}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-4 border-t border-brand-border/10">
                                <div className="flex justify-between items-center mb-1">
                                    <span className="text-sm text-brand-text-muted">Rango de Precios</span>
                                    <span className="font-semibold text-brand-text-main">{agency.priceRange}</span>
                                </div>
                            </div>

                            {(agency.website || agency.instagram || agency.behance) && (
                                <div className="pt-4 border-t border-brand-border/10">
                                    <h3 className="text-sm font-semibold text-brand-text-main uppercase tracking-wider mb-3">Portfolio & Social</h3>
                                    <div className="flex flex-wrap gap-3">
                                        {agency.website && (
                                            <motion.a
                                                href={agency.website.startsWith('http') ? agency.website : `https://${agency.website}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                whileHover={{ scale: 1.05 }}
                                                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F7F6F2] border border-[#E5DED2] text-[#232323] hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#A39382] hover:to-[#685D54] transition-all duration-300 group shadow-sm"
                                            >
                                                <Globe size={18} className="text-[#232323] group-hover:text-[#685D54] transition-colors" />
                                                <span className="text-sm font-medium">Website</span>
                                            </motion.a>
                                        )}
                                        {agency.instagram && (
                                            <motion.a
                                                href={agency.instagram.startsWith('http') ? agency.instagram : `https://instagram.com/${agency.instagram.replace('@', '')}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                whileHover={{ scale: 1.05 }}
                                                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F7F6F2] border border-[#E5DED2] text-[#232323] hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#A39382] hover:to-[#685D54] transition-all duration-300 group shadow-sm"
                                            >
                                                <Instagram size={18} className="text-[#232323] group-hover:text-[#685D54] transition-colors" />
                                                <span className="text-sm font-medium">Instagram</span>
                                            </motion.a>
                                        )}
                                        {agency.behance && (
                                            <motion.a
                                                href={agency.behance.startsWith('http') ? agency.behance : `https://behance.net/${agency.behance}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                whileHover={{ scale: 1.05 }}
                                                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F7F6F2] border border-[#E5DED2] text-[#232323] hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#A39382] hover:to-[#685D54] transition-all duration-300 group shadow-sm"
                                            >
                                                <ExternalLink size={18} className="text-[#232323] group-hover:text-[#685D54] transition-colors" />
                                                <span className="text-sm font-medium">Portfolio</span>
                                            </motion.a>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Footer con Formulario de Contacto */}
                        <div className="mt-8 pt-6 border-t border-brand-border/10 sticky bottom-0 bg-brand-bg-main">
                            <h3 className="text-2xl font-bold mb-4 text-brand-text-muted">Solicitar Información</h3>

                            {status === 'success' ? (
                                <div className="p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg text-center">
                                    <p className="font-bold">¡Todo listo!</p>
                                    <p>Tu solicitud ha sido enviada a Coconot. Nos comunicaremos contigo en breve.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <Input required type="text" name="name" placeholder="Tu Nombre Completo" onChange={handleChange} value={formData.name} disabled={status === 'loading'} />
                                    <Input required type="email" name="email" placeholder="Correo Electrónico" onChange={handleChange} value={formData.email} disabled={status === 'loading'} />
                                    <Input type="tel" name="phone" placeholder="Teléfono (Opcional)" onChange={handleChange} value={formData.phone} disabled={status === 'loading'} />
                                    <Input type="text" name="organization" placeholder="Empresa/Organización (Opcional)" onChange={handleChange} value={formData.organization} disabled={status === 'loading'} />

                                    <Button
                                        type="submit"
                                        variant="primary"
                                        className="w-full text-lg py-3"
                                        disabled={status === 'loading'}
                                    >
                                        {status === 'loading' ? 'Enviando...' : 'Solicitar Información'}
                                    </Button>

                                    {status === 'error' && (
                                        <p className="text-red-500 text-sm">Ocurrió un error. Por favor, inténtalo de nuevo.</p>
                                    )}
                                </form>
                            )}
                            <p className="text-xs text-center text-brand-text-muted/50 mt-3">
                                Respuesta típica en menos de 24h
                            </p>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
