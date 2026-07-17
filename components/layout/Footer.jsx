"use client";

import React, { useState } from 'react';
import { LegalModal } from '../modals/LegalModal';

export const Footer = () => {
    const [modalConfig, setModalConfig] = useState({ isOpen: false, type: 'privacy', title: '' });

    const openModal = (type, title) => {
        setModalConfig({ isOpen: true, type, title });
    };

    return (
        <footer id="footer" className="relative bg-ink border-t border-ink-line pt-24 pb-12 overflow-hidden">
            <div className="ambient-glow bg-brand-purple w-[500px] h-[500px] -bottom-40 left-1/3 opacity-[0.1]"></div>

            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 mb-16 relative z-10">
                <div className="col-span-2 space-y-6">
                    <div className="flex items-center gap-2">
                        <div className="inline-block bg-white/95 rounded-2xl px-4 py-2 shadow-lg">
                            <img src="/logo_latincode.png" alt="Latincode" className="h-9 w-auto object-contain" />
                        </div>
                    </div>
                    <p className="text-white/50 max-w-sm font-medium">
                        Impulsando el futuro tecnológico desde Latinoamérica con soluciones de software personalizadas y potenciadas por IA.
                    </p>
                </div>

                <div className="space-y-6">
                    <h5 className="text-white font-bold font-mono-accent text-xs uppercase tracking-[0.2em]">Navegación</h5>
                    <ul className="space-y-4 text-white/50 font-medium text-sm">
                        <li><a href="#hero" className="hover:text-brand-blue transition-colors">Inicio</a></li>
                        <li><a href="#servicios" className="hover:text-brand-blue transition-colors">Servicios</a></li>
                        <li><a href="#proyectos" className="hover:text-brand-blue transition-colors">Proyectos</a></li>
                    </ul>
                </div>

                <div className="space-y-6">
                    <h5 className="text-white font-bold font-mono-accent text-xs uppercase tracking-[0.2em]">Legal</h5>
                    <ul className="space-y-4 text-white/50 font-medium text-sm">
                        <li>
                            <button
                                onClick={() => openModal('privacy', 'Política de Privacidad')}
                                className="hover:text-brand-blue transition-colors cursor-pointer"
                            >
                                Privacidad
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => openModal('terms', 'Términos y Condiciones')}
                                className="hover:text-brand-blue transition-colors cursor-pointer"
                            >
                                Términos
                            </button>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 pt-12 border-t border-ink-line text-center relative z-10">
                <p className="text-white/40 text-[13px] font-bold">
                    © 2026 LatinCode. Todos los derechos reservados.
                </p>
            </div>

            <LegalModal
                isOpen={modalConfig.isOpen}
                onClose={() => setModalConfig({ ...modalConfig, isOpen: false })}
                title={modalConfig.title}
                type={modalConfig.type}
            />
        </footer>
    );
};
