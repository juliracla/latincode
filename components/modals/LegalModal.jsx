"use client";

import React, { useEffect } from 'react';

export const LegalModal = ({ isOpen, onClose, title, type }) => {
    // Prevent scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
            document.body.style.overflowX = 'hidden';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const content = {
        privacy: (
            <div className="space-y-6 text-slate-600 leading-relaxed">
                <p>En <strong>Latincode</strong>, valoramos su privacidad. Esta Política de Privacidad describe cómo recopilamos, utilizamos y protegemos su información personal cuando utiliza nuestro sitio web y servicios.</p>
                
                <section className="space-y-3">
                    <h4 className="text-slate-900 font-bold">1. Información que recopilamos</h4>
                    <p>Recopilamos información que usted nos proporciona directamente a través de nuestros formularios de contacto, incluyendo su nombre, dirección de correo electrónico y detalles sobre su proyecto.</p>
                </section>

                <section className="space-y-3">
                    <h4 className="text-slate-900 font-bold">2. Uso de la información</h4>
                    <p>Utilizamos la información recopilada para responder a sus consultas, proporcionar los servicios solicitados y mejorar la calidad de nuestra comunicación.</p>
                </section>

                <section className="space-y-3">
                    <h4 className="text-slate-900 font-bold">3. Protección de datos</h4>
                    <p>Implementamos medidas de seguridad técnicas y organizativas para proteger su información personal contra el acceso no autorizado, la alteración o la divulgación.</p>
                </section>

                <section className="space-y-3">
                    <h4 className="text-slate-900 font-bold">4. Contacto</h4>
                    <p>Si tiene alguna pregunta sobre esta política, puede contactarnos por medio de <strong>mensaje interno de TikTok o Instagram</strong>.</p>
                </section>
            </div>
        ),
        terms: (
            <div className="space-y-6 text-slate-600 leading-relaxed">
                <p>Al acceder y utilizar este sitio web, usted acepta los siguientes Términos y Condiciones de uso de <strong>Latincode</strong>.</p>
                
                <section className="space-y-3">
                    <h4 className="text-slate-900 font-bold">1. Uso del sitio</h4>
                    <p>El contenido de este sitio web es solo para su información general. Nos reservamos el derecho de modificar el contenido en cualquier momento sin previo aviso.</p>
                </section>

                <section className="space-y-3">
                    <h4 className="text-slate-900 font-bold">2. Propiedad Intelectual</h4>
                    <p>Este sitio contiene material que es propiedad de o está licenciado a Latincode. Esto incluye, pero no se limita a, el diseño, la apariencia y los gráficos.</p>
                </section>

                <section className="space-y-3">
                    <h4 className="text-slate-900 font-bold">3. Limitación de responsabilidad</h4>
                    <p>Latincode no será responsable de ningún daño indirecto o consecuente que surja del uso de este sitio o de los servicios prestados a través de él.</p>
                </section>

                <section className="space-y-3">
                    <h4 className="text-slate-900 font-bold">4. Ley aplicable</h4>
                    <p>Cualquier disputa que surja del uso de este sitio web estará sujeta a las leyes de la República de Colombia.</p>
                </section>
            </div>
        )
    };

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-6">
            {/* Overlay */}
            <div 
                className="absolute inset-0 bg-slate-900/40 backdrop-blur-md transition-opacity duration-500"
                onClick={onClose}
            ></div>

            {/* Modal Container */}
            <div className="relative w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden animate-fade-in animate-scale-up">
                {/* Header */}
                <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-10">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-brand-purple/10 flex items-center justify-center text-brand-purple text-lg">
                            <i className={`fa-solid ${type === 'privacy' ? 'fa-user-shield' : 'fa-file-invoice'}`}></i>
                        </div>
                        <h3 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">{title}</h3>
                    </div>
                    <button 
                        onClick={onClose}
                        className="w-10 h-10 rounded-full hover:bg-slate-50 flex items-center justify-center text-slate-400 hover:text-slate-900 transition-all cursor-pointer"
                    >
                        <i className="fa-solid fa-xmark text-xl"></i>
                    </button>
                </div>

                {/* Body Content */}
                <div className="px-8 py-8 max-h-[70vh] overflow-y-auto custom-scrollbar">
                    {content[type]}
                </div>

                {/* Footer */}
                <div className="px-8 py-6 bg-slate-50 border-t border-slate-100 flex justify-end">
                    <button 
                        onClick={onClose}
                        className="bg-brand-purple text-white px-8 py-3 rounded-full font-bold text-sm tracking-widest hover:bg-brand-purple-dark transition-all cursor-pointer shadow-lg shadow-brand-purple/20"
                    >
                        ENTENDIDO
                    </button>
                </div>
            </div>
        </div>
    );
};
