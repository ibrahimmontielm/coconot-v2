"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { addAgencyRegistration } from "@/lib/firestoreFunctions";
import { Button } from "@/components/ui/Button";
import { SERVICES_OPTIONS, PRICE_OPTIONS, LOCATION_OPTIONS } from "@/lib/constants";

export function AgencyRegistrationForm() {
    const [formData, setFormData] = useState({
        name: "",
        location: LOCATION_OPTIONS[0],
        priceRange: PRICE_OPTIONS[0],
        description: "",
        whatsapp: "",
        email: "",
        image: "",
        specialty: "",
    });

    const [selectedServices, setSelectedServices] = useState<string[]>([]);
    const [portfolioLinks, setPortfolioLinks] = useState({
        web: "",
        instagram: "",
        behance: "",
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState("");

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handlePortfolioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setPortfolioLinks((prev) => ({ ...prev, [name]: value }));
    };

    const toggleService = (service: string) => {
        setSelectedServices((prev) =>
            prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
        );
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setSuccess(false);

        try {
            if (!formData.name || !formData.email || !formData.location) {
                throw new Error("Por favor completa los campos obligatorios.");
            }

            const portfolio = Object.values(portfolioLinks).filter((link) => link.length > 0);

            // --- LOGO CORRECTION LOGIC ---
            let imageUrl = formData.image || "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1000";

            // Check if it's a Google Drive URL
            if (imageUrl.includes('drive.google.com')) {
                // Extract ID using regex (supports /file/d/ID and id=ID format)
                // Matches /d/ID or id=ID
                const driveIdMatch = imageUrl.match(/\/d\/([a-zA-Z0-9_-]+)|id=([a-zA-Z0-9_-]+)/);

                if (driveIdMatch) {
                    const driveId = driveIdMatch[1] || driveIdMatch[2];
                    if (driveId) {
                        // Reconstruct for direct download/view
                        imageUrl = `https://drive.google.com/uc?export=download&id=${driveId}`;
                    }
                }
            }
            // --- END LOGO CORRECTION LOGIC ---

            await addAgencyRegistration({
                name: formData.name,
                location: formData.location,
                priceRange: formData.priceRange,
                description: formData.description,
                services: selectedServices,
                whatsapp: formData.whatsapp,
                email: formData.email,
                image: imageUrl,
                specialty: formData.specialty,
                portfolio: portfolio,
                website: portfolioLinks.web,
                instagram: portfolioLinks.instagram,
                behance: portfolioLinks.behance,
            });

            setSuccess(true);
            setFormData({
                name: "",
                location: LOCATION_OPTIONS[0],
                priceRange: PRICE_OPTIONS[0],
                description: "",
                whatsapp: "",
                email: "",
                image: "",
                specialty: "",
            });
            setSelectedServices([]);
            setPortfolioLinks({ web: "", instagram: "", behance: "" });
        } catch (err: any) {
            console.error(err);
            setError(err.message || "Ocurrió un error al registrar la agencia.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full bg-brand-bg-secondary p-8 rounded-3xl shadow-xl border border-brand-border/20">
            {success ? (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                >
                    <div className="w-16 h-16 bg-brand-bg-main rounded-full flex items-center justify-center mx-auto mb-4 border border-brand-border/20">
                        <span className="text-3xl">🎉</span>
                    </div>
                    <h3 className="text-2xl font-bold text-brand-text-main mb-2">¡Registro Exitoso!</h3>
                    <p className="text-brand-text-muted">Tu agencia ha sido enviada para revisión y aparecerá pronto en el marketplace.</p>
                    <Button onClick={() => setSuccess(false)} variant="outline" className="mt-6">
                        Registrar otra agencia
                    </Button>
                </motion.div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-brand-text-main border-b border-brand-border/20 pb-2">Información General</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-brand-text-muted mb-1">Nombre de la Agencia *</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-2 rounded-xl border border-brand-border/40 focus:outline-none focus:ring-2 focus:ring-brand-text-main/10 focus:border-brand-text-main bg-brand-bg-main/50 text-brand-text-main placeholder:text-brand-text-main/40 transition-all duration-300"
                                    placeholder="Ej. Studio Creativo"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-brand-text-muted mb-1">Ciudad y Estado *</label>
                                <select
                                    name="location"
                                    value={formData.location}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-2 rounded-xl border border-brand-border/40 focus:outline-none focus:ring-2 focus:ring-brand-text-main/10 focus:border-brand-text-main bg-brand-bg-main/50 text-brand-text-main transition-all duration-300"
                                >
                                    {LOCATION_OPTIONS.map(option => (
                                        <option key={option} value={option}>{option}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-brand-text-muted mb-1">Logo (URL)</label>
                            <input
                                type="url"
                                name="image"
                                value={formData.image}
                                onChange={handleInputChange}
                                className="w-full px-4 py-2 rounded-xl border border-brand-border/40 focus:outline-none focus:ring-2 focus:ring-brand-text-main/10 focus:border-brand-text-main bg-brand-bg-main/50 text-brand-text-main placeholder:text-brand-text-main/40 transition-all duration-300"
                                placeholder="https://... (o Google Drive pública)"
                            />
                            <p className="text-xs text-brand-text-muted/60 mt-1">Pega la URL de tu logo. Soporta links directos o de Google Drive.</p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-brand-text-muted mb-1">Descripción *</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleInputChange}
                                required
                                rows={4}
                                className="w-full px-4 py-2 rounded-xl border border-brand-border/40 focus:outline-none focus:ring-2 focus:ring-brand-text-main/10 focus:border-brand-text-main bg-brand-bg-main/50 text-brand-text-main placeholder:text-brand-text-main/40 transition-all duration-300 resize-none"
                                placeholder="Cuéntanos sobre tu agencia, tu enfoque y por qué los clientes deberían elegirte."
                            />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-brand-text-main border-b border-brand-border/20 pb-2 pt-4">Servicios y Especialidad</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-brand-text-muted mb-1">Especialidad Principal</label>
                                <input
                                    type="text"
                                    name="specialty"
                                    value={formData.specialty}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-2 rounded-xl border border-brand-border/40 focus:outline-none focus:ring-2 focus:ring-brand-text-main/10 focus:border-brand-text-main bg-brand-bg-main/50 text-brand-text-main placeholder:text-brand-text-main/40 transition-all duration-300"
                                    placeholder="Ej. E-commerce, Branding, etc."
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-brand-text-muted mb-1">Rango de Precios</label>
                                <select
                                    name="priceRange"
                                    value={formData.priceRange}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-2 rounded-xl border border-brand-border/40 focus:outline-none focus:ring-2 focus:ring-brand-text-main/10 focus:border-brand-text-main bg-brand-bg-main/50 text-brand-text-main transition-all duration-300"
                                >
                                    {PRICE_OPTIONS.map(option => (
                                        <option key={option} value={option}>{option}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-brand-text-muted mb-2">Servicios Ofrecidos</label>
                            <div className="flex flex-wrap gap-2">
                                {SERVICES_OPTIONS.map((service) => (
                                    <button
                                        key={service}
                                        type="button"
                                        onClick={() => toggleService(service)}
                                        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${selectedServices.includes(service)
                                            ? "bg-brand-text-main text-brand-bg-main shadow-md transform scale-105"
                                            : "bg-brand-bg-main text-brand-text-muted hover:bg-brand-border/20"
                                            }`}
                                    >
                                        {service}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-brand-text-main border-b border-brand-border/20 pb-2 pt-4">Portafolio y Contacto</h3>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-brand-text-muted mb-1">Sitio Web</label>
                                <input
                                    type="text"
                                    name="web"
                                    value={portfolioLinks.web}
                                    onChange={handlePortfolioChange}
                                    className="w-full px-4 py-2 rounded-xl border border-brand-border/40 focus:outline-none focus:ring-2 focus:ring-brand-text-main/10 focus:border-brand-text-main bg-brand-bg-main/50 text-brand-text-main placeholder:text-brand-text-main/40 transition-all duration-300"
                                    placeholder="https://..."
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-brand-text-muted mb-1">Instagram</label>
                                <input
                                    type="text"
                                    name="instagram"
                                    value={portfolioLinks.instagram}
                                    onChange={handlePortfolioChange}
                                    className="w-full px-4 py-2 rounded-xl border border-brand-border/40 focus:outline-none focus:ring-2 focus:ring-brand-text-main/10 focus:border-brand-text-main bg-brand-bg-main/50 text-brand-text-main placeholder:text-brand-text-main/40 transition-all duration-300"
                                    placeholder="https://instagram.com/..."
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-brand-text-muted mb-1">Behance / Otro</label>
                                <input
                                    type="text"
                                    name="behance"
                                    value={portfolioLinks.behance}
                                    onChange={handlePortfolioChange}
                                    className="w-full px-4 py-2 rounded-xl border border-brand-border/40 focus:outline-none focus:ring-2 focus:ring-brand-text-main/10 focus:border-brand-text-main bg-brand-bg-main/50 text-brand-text-main placeholder:text-brand-text-main/40 transition-all duration-300"
                                    placeholder="https://behance.net/..."
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-brand-text-muted mb-1">WhatsApp (Teléfono)</label>
                                <input
                                    type="tel"
                                    name="whatsapp"
                                    value={formData.whatsapp}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-2 rounded-xl border border-brand-border/40 focus:outline-none focus:ring-2 focus:ring-brand-text-main/10 focus:border-brand-text-main bg-brand-bg-main/50 text-brand-text-main placeholder:text-brand-text-main/40 transition-all duration-300"
                                    placeholder="+52 55..."
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-brand-text-muted mb-1">Email de Contacto *</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-2 rounded-xl border border-brand-border/40 focus:outline-none focus:ring-2 focus:ring-brand-text-main/10 focus:border-brand-text-main bg-brand-bg-main/50 text-brand-text-main placeholder:text-brand-text-main/40 transition-all duration-300"
                                    placeholder="hola@agencia.com"
                                />
                            </div>
                        </div>
                    </div>

                    {error && <p className="text-red-500 text-sm text-center font-medium">{error}</p>}

                    <Button
                        type="submit"
                        disabled={loading}
                        variant="primary"
                        className="w-full h-14 text-lg"
                    >
                        {loading ? "Registrando..." : "Registrar Agencia"}
                    </Button>
                </form>
            )}
        </div>
    );
}
