"use client";

import React from 'react';

export const Hero = () => {
    return (
        <section id="hero" className="relative flex flex-col md:flex-row items-center pt-32 md:pt-20 pb-12 md:pb-6 md:h-screen overflow-hidden bg-white">
            {/* Ambient Background Elements */}
            <div className="ambient-glow bg-brand-purple w-[300px] md:w-[500px] h-[300px] md:h-[500px] -top-20 -left-20 opacity-[0.07]"></div>
            <div className="ambient-glow bg-blue-400 w-[200px] md:w-[400px] h-[200px] md:h-[400px] bottom-0 right-0 opacity-[0.05]"></div>
            
            <div className="max-w-7xl mx-auto px-6 md:px-24 flex flex-col md:grid md:grid-cols-2 items-center gap-4 md:gap-12 w-full relative md:mt-12">
                
                {/* Left Content */}
                <div className="space-y-6 md:space-y-8 z-10 opacity-0 animate-fade-in flex flex-col justify-center text-center md:text-left mt-8 md:mt-0">
                    <div className="space-y-4">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-[900] leading-[1.1] tracking-tight md:tracking-tighter font-display text-gradient">
                            Soluciones web <br className="hidden md:block"/>
                            potenciadas con IA
                        </h1>
                        
                        <p className="text-lg md:text-xl text-slate-800 max-w-md mx-auto md:mx-0 leading-relaxed font-medium opacity-0 animate-fade-in delay-100 italic border-l-2 md:border-l-2 border-brand-purple/30 pl-4 md:pl-6">
                            Más que código, creamos experiencias web potenciadas por IA. En <span className="text-brand-purple font-extrabold relative inline-block">
                                Latincode
                                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-purple/20"></span>
                            </span> diseñamos el software a tu medida.
                        </p>
                    </div>
                    
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 md:gap-6 opacity-0 animate-fade-in delay-200">
                        <a href="#contacto" className="bg-brand-purple hover:bg-brand-purple-dark text-white px-8 py-3 md:py-4 rounded-xl text-base md:text-lg font-bold transition-all shadow-2xl shadow-brand-purple/30 hover:-translate-y-1 active:scale-95 cursor-pointer inline-block">
                            Contáctame
                        </a>
                    </div>
                    
                    {/* Social Links con Glassmorphism - Ocultos en mobile porque se trasladaron debajo de la imagen */}
                    <div className="hidden md:flex flex-wrap justify-center md:justify-start gap-3 pt-4 opacity-0 animate-fade-in delay-300">
                        {[
                            { icon: 'fa-tiktok', label: 'tiktok', href: 'https://www.tiktok.com/@latin.code?_r=1&_t=ZS-94HeCXKUv8E' },
                            { icon: 'fa-instagram', label: 'Instagram', href: 'https://www.instagram.com/latin.code?igsh=MXhoZmhjNWo3em50NA==' },
                            { icon: 'fa-envelope', label: 'email', solid: true, href: 'mailto:contacto@latincode.com' }
                        ].map((social, idx) => (
                            <a key={idx} href={social.href} target={social.href.startsWith('http') ? "_blank" : undefined} rel={social.href.startsWith('http') ? "noopener noreferrer" : undefined} className="glass-card flex items-center gap-2 px-3 py-2 rounded-full transition-all group hover:scale-105 hover:bg-white/60">
                                <div className="w-6 h-6 rounded-full bg-brand-purple/10 flex items-center justify-center text-brand-purple group-hover:bg-brand-purple group-hover:text-white transition-colors">
                                    <i className={`${social.solid ? 'fa-solid' : 'fa-brands'} ${social.icon} text-[10px]`}></i>
                                </div>
                                <span className="font-bold text-slate-700 text-[9px] md:text-[10px] uppercase tracking-widest">{social.label}</span>
                            </a>
                        ))}
                    </div>
                </div>
                
                {/* Right Content (Image) */}
                <div className="relative w-full h-auto md:h-full flex flex-col items-center justify-center mt-8 md:mt-0">
                    {/* Geometric Aesthetic Elements - ajustados para mobile */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] md:w-[110%] aspect-square border border-brand-purple/10 rounded-full animate-[spin_20s_linear_infinite] pointer-events-none -z-10"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] md:w-[90%] aspect-square border-2 border-dashed border-brand-purple/5 rounded-full animate-[spin_30s_linear_infinite_reverse] pointer-events-none -z-10"></div>

                    {/* Background Circle with Blur */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] md:w-[100%] aspect-square bg-gradient-to-br from-brand-purple via-brand-purple/80 to-blue-500 rounded-full blur-3xl opacity-[0.08] -z-10"></div>
                    
                    {/* Person Image */}
                    <div className="relative z-10 w-full max-w-[200px] md:max-w-xs lg:max-w-sm ml-auto mr-auto md:mr-0 transform hover:scale-[1.05] md:translate-y-16 transition-transform duration-1000 ease-out preserve-3d">
                        {/* Mobile Image */}
                        <img 
                            src="/perfil 2.png" 
                            alt="Desarrollador - Latincode Mobile" 
                            className="block md:hidden w-full h-auto drop-shadow-[0_20px_50px_rgba(99,32,238,0.2)]"
                        />
                        {/* Desktop Image */}
                        <img 
                            src="/developer.png" 
                            alt="Desarrollador - Latincode Desktop" 
                            className="hidden md:block w-full h-auto drop-shadow-[0_20px_50px_rgba(99,32,238,0.2)]"
                        />
                    </div>

                </div>
            </div>
        </section>
    );
};
