"use client";

import React, { useState, useEffect } from 'react';

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
            document.body.style.overflowX = 'hidden';
        }
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isOpen]);

    const navLinks = [
        { name: 'Servicios', href: '#servicios', icon: 'fa-layer-group' },
        { name: 'Proyectos', href: '#proyectos', icon: 'fa-code' },
    ];

    return (
        <>
            {/* Desktop Navbar */}
            <nav className={`fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-[95%] max-w-6xl transition-all duration-500 hidden md:block ${isScrolled ? 'translate-y-[-10px]' : 'translate-y-0'}`}>
                <div className={`glass-nav rounded-full px-10 flex items-center justify-between shadow-2xl border border-white/20 transition-all bg-white/90 backdrop-blur-2xl ${isScrolled ? 'py-3' : 'py-5'}`}>
                    <div className="flex items-center gap-12 flex-1">
                        {navLinks.map((link) => (
                            <a key={link.name} href={link.href} className="text-[13px] font-bold text-slate-800 hover:text-brand-purple transition-all uppercase tracking-[0.15em] relative group">
                                {link.name}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-purple transition-all group-hover:w-full"></span>
                            </a>
                        ))}
                    </div>
                    <div className="flex-shrink-0 px-6">
                        <a href="#" className="block hover:scale-110 transition-transform active:scale-95">
                            <img src="/logo_latincode.png" alt="Latincode" className="h-10 md:h-12 w-auto object-contain" />
                        </a>
                    </div>
                    <div className="flex items-center justify-end flex-1">
                        <a href="#contacto" className="bg-brand-purple text-white px-10 py-3.5 rounded-full font-black text-[11px] uppercase tracking-[0.2em] hover:bg-brand-purple-dark transition-all shadow-xl shadow-brand-purple/20 hover:-translate-y-0.5 hover:scale-105 active:scale-95 cursor-pointer inline-block text-center">
                            Comencemos
                        </a>
                    </div>
                </div>
            </nav>

            {/* Mobile Navbar - Ultra-Modern Glass Capsule Bar */}
            <div className={`fixed top-0 left-0 right-0 z-[110] md:hidden transition-all duration-700 ${isOpen ? 'opacity-0 invisible -translate-y-full' : 'opacity-100 visible translate-y-0'}`}>
                <div className="px-4 py-4">
                    <div className={`mx-auto max-w-[280px] transition-all duration-500 ease-out relative group ${isScrolled ? 'max-w-[200px]' : 'max-w-[260px]'}`}>
                        {/* Decorative background glow behind logo */}
                        <div className="absolute inset-0 bg-brand-purple/5 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        
                        <div className={`
                            relative flex items-center justify-center px-6 transition-all duration-500
                            bg-white/80 backdrop-blur-3xl border border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.08)]
                            ${isScrolled ? 'py-2 rounded-2xl shadow-sm' : 'py-4 rounded-[2rem] shadow-xl'}
                        `}>
                            {/* Accent Line top */}
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/4 h-[1px] bg-gradient-to-r from-transparent via-brand-purple/20 to-transparent"></div>
                            
                            <div className="transition-transform active:scale-95 duration-300">
                                <img 
                                    src="/logo_latincode.png" 
                                    alt="Latincode" 
                                    className={`transition-all duration-500 ${isScrolled ? 'h-8' : 'h-11'} w-auto object-contain drop-shadow-sm`} 
                                />
                            </div>

                            {/* Subtle Glass Shine Effect */}
                            <div className="absolute inset-0 rounded-inherit overflow-hidden pointer-events-none">
                                <div className="absolute -top-[100%] -left-[100%] w-[300%] h-[300%] bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.2)_50%,transparent_75%)] animate-[shimmer_6s_infinite] opacity-30"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Blinking Arrow Side Trigger (Side-Center) */}
            <div className={`fixed top-1/2 right-0 -translate-y-1/2 z-[120] md:hidden transition-all duration-700 ${isOpen ? 'translate-x-full invisible' : 'translate-x-0 visible'}`}>
                <button 
                    onClick={() => setIsOpen(!isOpen)}
                    className="flex flex-col items-center justify-center w-10 h-24 rounded-l-2xl bg-white/95 backdrop-blur-3xl border-l border-y border-brand-purple/20 shadow-[-15px_0_40px_rgba(0,0,0,0.08)] transition-all active:scale-90 group relative"
                >
                    {/* Animated Blinking Arrow */}
                    <div className="flex flex-col items-center justify-center gap-1 animate-pulse">
                        <i className="fa-solid fa-chevron-left text-brand-purple text-xl animate-[bounce_2s_infinite] [animation-direction:reverse]"></i>
                        <div className="w-1.5 h-1.5 bg-brand-purple rounded-full opacity-40 shadow-[0_0_8px_rgba(99,32,238,0.5)]"></div>
                    </div>

                    {/* Subtle Glow Accent */}
                    <div className="absolute top-1/2 left-0 -translate-y-1/2 w-4 h-full bg-gradient-to-r from-brand-purple/5 to-transparent pointer-events-none rounded-l-2xl"></div>
                </button>
            </div>

            {/* Close Button for Side Menu (Only visible when open) */}
            <button 
                onClick={() => setIsOpen(false)}
                className={`fixed top-6 right-6 z-[120] md:hidden w-12 h-12 rounded-2xl bg-brand-purple text-white flex items-center justify-center shadow-xl transition-all duration-500 ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-50 pointer-events-none'}`}
            >
                <i className="fa-solid fa-xmark text-xl"></i>
            </button>

            {/* Fullscreen Side Slide Menu Overlay */}
            <div className={`fixed inset-0 z-[105] md:hidden transition-all duration-700 ease-[cubic-bezier(0.85,0,0.15,1)] ${isOpen ? 'visible' : 'invisible pointer-events-none'}`}>
                {/* Backdrop with Blur */}
                <div 
                    className={`absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-700 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
                    onClick={() => setIsOpen(false)}
                ></div>
                
                {/* Menu Panel - Slides from Right */}
                <div className={`absolute top-0 right-0 h-full w-full bg-white transition-transform duration-700 ease-[cubic-bezier(0.85,0,0.15,1)] flex flex-col p-10 pt-32 shadow-[-20px_0_50px_rgba(0,0,0,0.1)] ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                    
                    {/* Background Decorative Element */}
                    <div className="absolute top-20 right-0 w-64 h-64 bg-brand-purple/5 rounded-full blur-3xl -z-10"></div>
                    <div className="absolute bottom-10 left-0 w-48 h-48 bg-blue-500/5 rounded-full blur-3xl -z-10"></div>

                    <div className="flex flex-col gap-8">
                        <div className="space-y-2">
                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-purple/40">Menú</span>
                            <div className="h-[2px] w-12 bg-brand-purple/20"></div>
                        </div>
                        
                        <div className="flex flex-col gap-2">
                            {navLinks.map((link, idx) => (
                                <a 
                                    key={link.name} 
                                    href={link.href} 
                                    onClick={() => setIsOpen(false)}
                                    className={`flex items-center justify-between group py-4 border-b border-slate-100 transition-all duration-500 delay-[${idx * 100}ms] ${isOpen ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}
                                >
                                    <div className="flex items-center gap-6">
                                        <div className="w-12 h-12 rounded-2xl bg-brand-purple/5 flex items-center justify-center text-brand-purple transition-transform group-hover:scale-110">
                                            <i className={`fa-solid ${link.icon} text-lg`}></i>
                                        </div>
                                        <span className="text-3xl font-black text-slate-900 group-hover:text-brand-purple transition-colors tracking-tighter">{link.name}</span>
                                    </div>
                                    <i className="fa-solid fa-arrow-right text-slate-300 group-hover:text-brand-purple transition-all -translate-x-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0"></i>
                                </a>
                            ))}
                        </div>
                        
                        <div className="pt-10 space-y-8 mt-auto">
                            <a href="#contacto" onClick={() => setIsOpen(false)} className="bg-brand-purple text-white w-full py-6 rounded-[2rem] font-black text-sm uppercase tracking-widest shadow-2xl shadow-brand-purple/30 hover:shadow-brand-purple/40 active:scale-[0.98] transition-all cursor-pointer inline-block text-center">
                                Hablemos Ahora
                            </a>
                            
                            {/* Social Footer in Menu */}
                            <div className="flex justify-center gap-8">
                                <a href="https://www.tiktok.com/@latin.code?_r=1&_t=ZS-94HeCXKUv8E" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-slate-100 flex items-center justify-center text-slate-400 hover:text-brand-purple hover:border-brand-purple transition-all">
                                    <i className="fa-brands fa-tiktok text-xl"></i>
                                </a>
                                <a href="https://www.instagram.com/latin.code?igsh=MXhoZmhjNWo3em50NA==" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-slate-100 flex items-center justify-center text-slate-400 hover:text-brand-purple hover:border-brand-purple transition-all">
                                    <i className="fa-brands fa-instagram text-xl"></i>
                                </a>
                                <a href="mailto:contacto@latincode.com" className="w-12 h-12 rounded-full border border-slate-100 flex items-center justify-center text-slate-400 hover:text-brand-purple hover:border-brand-purple transition-all">
                                    <i className="fa-solid fa-envelope text-xl"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};
