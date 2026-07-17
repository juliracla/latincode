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
                <div className={`glass-nav rounded-full px-10 flex items-center justify-between shadow-2xl transition-all ${isScrolled ? 'py-3' : 'py-5'}`}>
                    <div className="flex items-center gap-12 flex-1">
                        {navLinks.map((link) => (
                            <a key={link.name} href={link.href} className="text-[11px] font-mono-accent font-bold text-white/70 hover:text-brand-blue transition-all uppercase tracking-[0.2em] relative group">
                                <span className="text-brand-purple/60 mr-1">//</span>{link.name}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-blue transition-all group-hover:w-full"></span>
                            </a>
                        ))}
                    </div>
                    <div className="flex-shrink-0 px-6">
                        <a href="#" className="block hover:scale-110 transition-transform active:scale-95 bg-white/95 rounded-full px-5 py-1.5 shadow-lg">
                            <img src="/logo_latincode.png" alt="Latincode" className="h-8 md:h-9 w-auto object-contain" />
                        </a>
                    </div>
                    <div className="flex items-center justify-end flex-1">
                        <a href="#contacto" className="bg-brand-purple text-white px-10 py-3.5 rounded-full font-black text-[11px] uppercase tracking-[0.2em] hover:bg-brand-purple-dark transition-all shadow-xl shadow-brand-purple/30 hover:-translate-y-0.5 hover:scale-105 active:scale-95 cursor-pointer inline-block text-center">
                            Comencemos
                        </a>
                    </div>
                </div>
            </nav>

            {/* Mobile Navbar */}
            <div className={`fixed top-0 left-0 right-0 z-[110] md:hidden transition-all duration-700 ${isOpen ? 'opacity-0 invisible -translate-y-full' : 'opacity-100 visible translate-y-0'}`}>
                <div className="px-4 py-4">
                    <div className={`mx-auto max-w-[280px] transition-all duration-500 ease-out relative group ${isScrolled ? 'max-w-[200px]' : 'max-w-[260px]'}`}>
                        <div className="absolute inset-0 bg-brand-purple/10 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>

                        <div className={`
                            relative flex items-center justify-center px-6 transition-all duration-500
                            glass-nav shadow-[0_8px_32px_rgba(0,0,0,0.35)]
                            ${isScrolled ? 'py-2 rounded-2xl' : 'py-4 rounded-[2rem] shadow-xl'}
                        `}>
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/4 h-[1px] bg-gradient-to-r from-transparent via-brand-purple/40 to-transparent"></div>

                            <div className="transition-transform active:scale-95 duration-300 bg-white/95 rounded-full px-4 py-1 shadow-md">
                                <img
                                    src="/logo_latincode.png"
                                    alt="Latincode"
                                    className={`transition-all duration-500 ${isScrolled ? 'h-6' : 'h-8'} w-auto object-contain`}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Blinking Arrow Side Trigger */}
            <div className={`fixed top-1/2 right-0 -translate-y-1/2 z-[120] md:hidden transition-all duration-700 ${isOpen ? 'translate-x-full invisible' : 'translate-x-0 visible'}`}>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="flex flex-col items-center justify-center w-10 h-24 rounded-l-2xl bg-ink-soft border-l border-y border-brand-purple/30 shadow-[-15px_0_40px_rgba(0,0,0,0.35)] transition-all active:scale-90 group relative"
                >
                    <div className="flex flex-col items-center justify-center gap-1 animate-pulse">
                        <i className="fa-solid fa-chevron-left text-brand-blue text-xl animate-[bounce_2s_infinite] [animation-direction:reverse]"></i>
                        <div className="w-1.5 h-1.5 bg-brand-purple rounded-full opacity-60 shadow-[0_0_8px_rgba(99,32,238,0.6)]"></div>
                    </div>
                    <div className="absolute top-1/2 left-0 -translate-y-1/2 w-4 h-full bg-gradient-to-r from-brand-purple/10 to-transparent pointer-events-none rounded-l-2xl"></div>
                </button>
            </div>

            {/* Close Button */}
            <button
                onClick={() => setIsOpen(false)}
                className={`fixed top-6 right-6 z-[120] md:hidden w-12 h-12 rounded-2xl bg-brand-purple text-white flex items-center justify-center shadow-xl transition-all duration-500 ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-50 pointer-events-none'}`}
            >
                <i className="fa-solid fa-xmark text-xl"></i>
            </button>

            {/* Fullscreen Side Slide Menu Overlay */}
            <div className={`fixed inset-0 z-[105] md:hidden transition-all duration-700 ease-[cubic-bezier(0.85,0,0.15,1)] ${isOpen ? 'visible' : 'invisible pointer-events-none'}`}>
                <div
                    className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-700 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
                    onClick={() => setIsOpen(false)}
                ></div>

                <div className={`absolute top-0 right-0 h-full w-full bg-ink transition-transform duration-700 ease-[cubic-bezier(0.85,0,0.15,1)] flex flex-col p-10 pt-32 shadow-[-20px_0_50px_rgba(0,0,0,0.4)] ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>

                    <div className="absolute top-20 right-0 w-64 h-64 bg-brand-purple/10 rounded-full blur-3xl -z-10"></div>
                    <div className="absolute bottom-10 left-0 w-48 h-48 bg-brand-blue/10 rounded-full blur-3xl -z-10"></div>

                    <div className="flex flex-col gap-8">
                        <div className="space-y-2">
                            <span className="text-[10px] font-mono-accent font-bold uppercase tracking-[0.4em] text-brand-blue/70">// Menú</span>
                            <div className="h-[2px] w-12 bg-brand-purple/40"></div>
                        </div>

                        <div className="flex flex-col gap-2">
                            {navLinks.map((link, idx) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className={`flex items-center justify-between group py-4 border-b border-ink-line transition-all duration-500 delay-[${idx * 100}ms] ${isOpen ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}
                                >
                                    <div className="flex items-center gap-6">
                                        <div className="w-12 h-12 rounded-2xl bg-brand-purple/10 flex items-center justify-center text-brand-purple transition-transform group-hover:scale-110">
                                            <i className={`fa-solid ${link.icon} text-lg`}></i>
                                        </div>
                                        <span className="text-3xl font-black text-white group-hover:text-brand-blue transition-colors tracking-tighter">{link.name}</span>
                                    </div>
                                    <i className="fa-solid fa-arrow-right text-white/20 group-hover:text-brand-blue transition-all -translate-x-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0"></i>
                                </a>
                            ))}
                        </div>

                        <div className="pt-10 space-y-8 mt-auto">
                            <a href="#contacto" onClick={() => setIsOpen(false)} className="bg-brand-purple text-white w-full py-6 rounded-[2rem] font-black text-sm uppercase tracking-widest shadow-2xl shadow-brand-purple/40 hover:shadow-brand-purple/50 active:scale-[0.98] transition-all cursor-pointer inline-block text-center">
                                Hablemos Ahora
                            </a>

                            <div className="flex justify-center gap-10">
                                <a href="https://www.tiktok.com/@latin.code?_r=1&_t=ZS-94HeCXKUv8E" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-2xl border border-ink-line flex items-center justify-center text-white/40 hover:text-brand-blue hover:border-brand-blue transition-all shadow-sm">
                                    <i className="fa-brands fa-tiktok text-2xl"></i>
                                </a>
                                <a href="https://www.instagram.com/latin.code?igsh=MXhoZmhjNWo3em50NA==" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-2xl border border-ink-line flex items-center justify-center text-white/40 hover:text-brand-blue hover:border-brand-blue transition-all shadow-sm">
                                    <i className="fa-brands fa-instagram text-2xl"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};
