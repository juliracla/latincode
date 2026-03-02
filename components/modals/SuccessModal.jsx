"use client";

import React, { useEffect } from 'react';

export const SuccessModal = ({ isOpen, onClose }) => {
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

    return (
        <div className="fixed inset-0 z-[210] flex items-center justify-center p-4">
            {/* Overlay */}
            <div 
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-md transition-opacity duration-500"
                onClick={onClose}
            ></div>

            {/* Modal Container */}
            <div className="relative w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl overflow-hidden animate-fade-in animate-scale-up text-center p-10">
                {/* Success Icon */}
                <div className="w-20 h-20 bg-brand-purple/10 rounded-full flex items-center justify-center mx-auto mb-6 text-brand-purple text-3xl">
                    <i className="fa-solid fa-paper-plane animate-pulse"></i>
                </div>

                <h3 className="text-2xl md:text-3xl font-[900] text-slate-900 tracking-tight mb-4">¡Gracias por escribirnos!</h3>
                <p className="text-slate-600 font-medium leading-relaxed mb-8">
                    Tu mensaje ha sido recibido con éxito. En <strong>Latincode</strong> estamos emocionados por conocer tu proyecto y nos contactaremos contigo lo antes posible.
                </p>

                <button 
                    onClick={onClose}
                    className="w-full bg-brand-purple text-white py-4 rounded-2xl font-bold text-base tracking-widest hover:bg-brand-purple-dark transition-all cursor-pointer shadow-xl shadow-brand-purple/20 hover:scale-[1.02] active:scale-[0.98]"
                >
                    CERRAR
                </button>

                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-purple/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-500/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl"></div>
            </div>
        </div>
    );
};
