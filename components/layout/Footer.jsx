"use client";

import React, { useState } from 'react';
import { LegalModal } from '../modals/LegalModal';

export const Footer = () => {
    const [modalConfig, setModalConfig] = useState({ isOpen: false, type: 'privacy', title: '' });

    const openModal = (type, title) => {
        setModalConfig({ isOpen: true, type, title });
    };

    return (
        <footer id="footer" className="bg-slate-50 border-t border-slate-200 pt-24 pb-12">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 mb-16">
                <div className="col-span-2 space-y-6">
                    <div className="flex items-center gap-2">
                        <img src="/logo_latincode.png" alt="Latincode" className="h-12 w-auto object-contain" />
                    </div>
                    <p className="text-slate-600 max-w-sm font-medium">
                        Impulsando el futuro tecnológico desde Latinoamérica con soluciones de software personalizadas y potenciadas por IA.
                    </p>
                </div>
                
                <div className="space-y-6">
                    <h5 className="text-slate-900 font-bold">Navegación</h5>
                    <ul className="space-y-4 text-slate-500 font-medium text-sm">
                        <li><a href="#hero" className="hover:text-brand-purple transition-colors">Inicio</a></li>
                        <li><a href="#servicios" className="hover:text-brand-purple transition-colors">Servicios</a></li>
                        <li><a href="#proyectos" className="hover:text-brand-purple transition-colors">Proyectos</a></li>
                    </ul>
                </div>
                
                <div className="space-y-6">
                    <h5 className="text-slate-900 font-bold">Legal</h5>
                    <ul className="space-y-4 text-slate-500 font-medium text-sm">
                        <li>
                            <button 
                                onClick={() => openModal('privacy', 'Política de Privacidad')} 
                                className="hover:text-brand-purple transition-colors cursor-pointer"
                            >
                                Privacidad
                            </button>
                        </li>
                        <li>
                            <button 
                                onClick={() => openModal('terms', 'Términos y Condiciones')} 
                                className="hover:text-brand-purple transition-colors cursor-pointer"
                            >
                                Términos
                            </button>
                        </li>
                    </ul>
                </div>
            </div>
            
            <div className="max-w-7xl mx-auto px-6 pt-12 border-t border-slate-200 text-center">
                <p className="text-slate-500 text-[13px] font-bold">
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
