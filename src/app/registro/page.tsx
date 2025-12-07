import { AgencyRegistrationForm } from "@/components/AgencyRegistrationForm";

export default function RegistrationPage() {
    return (
        <div className="min-h-screen bg-[#F9F9F7] flex flex-col font-[family-name:var(--font-geist-sans)]">
            <div className="flex-grow pt-8 pb-16 px-4">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-10">
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
                            Únete a Coconot.
                        </h1>
                        <p className="text-xl text-gray-500 max-w-xl mx-auto">
                            Registra tu agencia gratis y comienza a conectar con marcas que buscan talento como el tuyo.
                        </p>
                    </div>

                    <AgencyRegistrationForm />
                </div>
            </div>
        </div>
    );
}
