"use client";

import React, { useState, useEffect, useRef } from 'react';

const socials = [
    { icon: 'fa-whatsapp', label: 'WhatsApp', href: 'https://wa.me/573194168176' },
    { icon: 'fa-instagram', label: 'Instagram', href: 'https://www.instagram.com/latin.code?igsh=MXhoZmhjNWo3em50NA==' },
    { icon: 'fa-tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@latin.code?_r=1&_t=ZS-94HeCXKUv8E' },
];

const navLinks = [
    { label: 'Inicio' },
    { label: 'Nosotros' },
    { label: 'Proyectos' },
];

const services = [
    {
        title: 'App Web',
        icon: 'fa-window-maximize',
        variant: 'purple',
        pos: 'top-[15%] left-[0%] md:left-[0%]',
        float: 'animate-float',
        tail: 'rounded-bl-md',
        desc: 'Desarrollamos aplicaciones web a medida: rápidas, escalables y con interfaces modernas. Integramos Inteligencia Artificial para automatizar procesos y ofrecer experiencias inteligentes a tus usuarios.',
    },
    {
        title: 'App Móviles',
        icon: 'fa-mobile-screen-button',
        variant: 'blue',
        pos: 'bottom-[20%] left-[-2%] md:left-[-1%]',
        float: 'animate-float-slow',
        tail: 'rounded-tl-md',
        desc: 'Creamos apps móviles nativas y multiplataforma (React Native) para iOS y Android, conectadas a tu backend y potenciadas con funciones de IA para llegar a tus clientes donde estén.',
    },
    {
        title: 'Automatización',
        icon: 'fa-gears',
        variant: 'purple',
        pos: 'top-[9%] right-[0%] md:right-[0%]',
        float: 'animate-float-slow',
        tail: 'rounded-br-md',
        desc: 'Automatizamos tareas y flujos de trabajo repetitivos para que tu equipo se enfoque en lo importante. Conectamos tus herramientas, eliminamos el trabajo manual y reducimos errores.',
    },
    {
        title: 'Agentes IA · N8N',
        icon: 'fa-robot',
        variant: 'solid',
        pos: 'bottom-[14%] right-[-2%] md:right-[0%]',
        float: 'animate-float',
        tail: 'rounded-tr-md',
        desc: 'Implementamos agentes de IA autónomos y flujos con N8N que razonan, planifican y ejecutan tareas de punta a punta: chatbots, integraciones y automatizaciones inteligentes conectadas a tus sistemas.',
    },
];

const techs = [
    { name: 'React', icon: 'fa-brands fa-react' },
    { name: 'Next.js', icon: 'fa-solid fa-forward' },
    { name: 'React Native', icon: 'fa-solid fa-mobile-screen' },
    { name: 'N8N', icon: 'fa-solid fa-diagram-project' },
    { name: 'Supabase', icon: 'fa-solid fa-database' },
    { name: 'Inteligencia Artificial', icon: 'fa-solid fa-brain' },
];

const values = [
    { icon: 'fa-brain', title: 'IA primero', desc: 'Integramos Inteligencia Artificial en cada solución para automatizar y potenciar tu negocio.' },
    { icon: 'fa-wand-magic-sparkles', title: 'A tu medida', desc: 'Nada de plantillas: diseñamos y desarrollamos software adaptado exactamente a tu operación.' },
    { icon: 'fa-headset', title: 'Cerca de ti', desc: 'Comunicación directa y acompañamiento cercano en cada etapa del proyecto.' },
];

const projects = [
    {
        title: 'Automatización con N8N',
        desc: 'Flujo de automatización real construido en N8N que conecta herramientas y ejecuta tareas de forma autónoma. Mira la demo en video.',
        icon: 'fa-diagram-project',
        tags: ['N8N', 'Automatización', 'IA'],
        video: '/n8n-demo.mp4',
    },
    {
        title: 'Sistema de Inventarios',
        desc: 'Aplicación web para gestionar inventarios de una empresa de mobiliario de forma sencilla y centralizada.',
        icon: 'fa-warehouse',
        tags: ['Web', 'Dashboard'],
        link: 'https://jiracontrol.lat/auth',
    },
    {
        title: 'Tu Concurso Docente',
        desc: 'Plataforma web para la preparación del concurso docente: simulacros, material de estudio y seguimiento del progreso de cada aspirante.',
        icon: 'fa-graduation-cap',
        tags: ['Web App', 'Educación'],
        link: 'https://tuconcursodocente.co',
    },
    {
        title: 'Greenly · Gestión de tareas',
        desc: 'Plataforma web para planificar, asignar y hacer seguimiento a las tareas diarias del equipo, con estados y control de avance en tiempo real.',
        icon: 'fa-list-check',
        tags: ['Web App', 'Productividad', 'Equipos'],
        link: 'https://greenly.lat/login',
    },
    {
        title: 'Escáner de precios con IA',
        desc: 'Aplicación móvil que escanea precios de productos en un supermercado usando inteligencia artificial.',
        icon: 'fa-boxes-stacked',
        tags: ['React Native', 'Supabase', 'IA'],
        link: 'https://www.pareai.co/',
    },
];

const projTotal = projects.length;

const bubbleStyles = {
    purple: {
        wrap: 'bg-white border border-brand-purple/10 shadow-[0_10px_30px_rgba(99,32,238,0.12)]',
        icon: 'bg-brand-purple/10 text-brand-purple',
        text: 'text-[#14121D]',
    },
    blue: {
        wrap: 'bg-white border border-brand-blue/15 shadow-[0_10px_30px_rgba(63,177,242,0.15)]',
        icon: 'bg-brand-blue/10 text-brand-blue',
        text: 'text-[#14121D]',
    },
    solid: {
        wrap: 'bg-brand-purple shadow-[0_12px_34px_rgba(99,32,238,0.35)]',
        icon: 'bg-white/15 text-white',
        text: 'text-white',
    },
};

const modalAccent = {
    purple: 'bg-brand-purple/10 text-brand-purple',
    blue: 'bg-brand-blue/10 text-brand-blue',
    solid: 'bg-brand-purple/10 text-brand-purple',
};

const total = navLinks.length;

export const Hero = () => {
    const [active, setActive] = useState(null);       // open service or null
    const [socialOpen, setSocialOpen] = useState(false); // mobile social drawer
    const [current, setCurrent] = useState(0);        // carousel slide index
    const [videoOpen, setVideoOpen] = useState(null); // video demo viewer src
    const [projIndex, setProjIndex] = useState(0);    // projects carousel index
    const [perView, setPerView] = useState(2);        // projects cards per view
    const pausedRef = useRef(false);                  // autoplay pause on hover
    const trackRef = useRef(null);
    const [trackH, setTrackH] = useState(null);       // height of active slide

    const projMax = Math.max(0, projTotal - perView); // last valid projects index

    useEffect(() => {
        const onKey = (e) => { if (e.key === 'Escape') { setActive(null); setSocialOpen(false); setVideoOpen(null); } };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    // Keep the carousel height matched to the active slide (precise, no extra space)
    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;
        const measure = () => {
            const slide = track.children[current];
            if (slide) setTrackH(slide.offsetHeight);
        };
        measure();
        const ro = new ResizeObserver(measure);
        Array.from(track.children).forEach((c) => ro.observe(c));
        window.addEventListener('resize', measure);
        return () => { ro.disconnect(); window.removeEventListener('resize', measure); };
    }, [current]);

    // Projects carousel: cards per view responsive to screen width
    useEffect(() => {
        const upd = () => setPerView(window.innerWidth < 768 ? 1 : 2);
        upd();
        window.addEventListener('resize', upd);
        return () => window.removeEventListener('resize', upd);
    }, []);

    // Clamp index if the number of visible cards changes
    useEffect(() => { setProjIndex((i) => Math.min(i, projMax)); }, [projMax]);

    // Autoplay (pauses on hover)
    useEffect(() => {
        const id = setInterval(() => {
            if (pausedRef.current) return;
            setProjIndex((i) => (i >= projMax ? 0 : i + 1));
        }, 3800);
        return () => clearInterval(id);
    }, [projMax]);

    const service = active !== null ? services[active] : null;
    const go = (idx) => { setCurrent(idx); setSocialOpen(false); };

    return (
        <section id="hero" className="relative flex flex-col overflow-hidden">
            <style>{`
                @keyframes heroAuroraA {
                    0%   { transform: translate(0, 0) scale(1); }
                    33%  { transform: translate(8%, 6%) scale(1.12); }
                    66%  { transform: translate(-6%, 10%) scale(0.95); }
                    100% { transform: translate(0, 0) scale(1); }
                }
                @keyframes heroAuroraB {
                    0%   { transform: translate(0, 0) scale(1); }
                    33%  { transform: translate(-10%, 8%) scale(0.9); }
                    66%  { transform: translate(7%, -6%) scale(1.15); }
                    100% { transform: translate(0, 0) scale(1); }
                }
                @keyframes heroAuroraC {
                    0%   { transform: translate(-50%, 0) scale(1); }
                    50%  { transform: translate(-44%, -8%) scale(1.1); }
                    100% { transform: translate(-50%, 0) scale(1); }
                }
                .hero-aurora-a { animation: heroAuroraA 18s ease-in-out infinite; }
                .hero-aurora-b { animation: heroAuroraB 22s ease-in-out infinite; }
                .hero-aurora-c { animation: heroAuroraC 26s ease-in-out infinite; }
                @keyframes heroPop {
                    from { opacity: 0; transform: translateY(12px) scale(0.96); }
                    to   { opacity: 1; transform: translateY(0) scale(1); }
                }
                .hero-pop { animation: heroPop 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
                @keyframes bgWash {
                    0%   { background-position: 0% 50%; }
                    50%  { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
                .hero-bg-wash {
                    background: linear-gradient(120deg, #E9DEFB 0%, #DCEAFD 22%, #F0E3FC 45%, #DFEBFE 68%, #EADFFB 100%);
                    background-size: 300% 300%;
                    animation: bgWash 20s ease-in-out infinite;
                }
                @media (prefers-reduced-motion: reduce) {
                    .hero-aurora-a, .hero-aurora-b, .hero-aurora-c, .hero-pop, .hero-bg-wash { animation: none; }
                }
            `}</style>

            {/* App-wide animated background: fixed so it fills the whole viewport at all times */}
            <div className="hero-bg-wash fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: -1 }}>
                <div className="hero-aurora-a absolute top-[-15%] left-[8%] w-[42vw] h-[42vw] max-w-[620px] max-h-[620px] rounded-full blur-[90px] bg-[radial-gradient(circle,rgba(99,32,238,0.28)_0%,transparent_70%)]"></div>
                <div className="hero-aurora-b absolute top-[10%] right-[2%] w-[38vw] h-[38vw] max-w-[560px] max-h-[560px] rounded-full blur-[90px] bg-[radial-gradient(circle,rgba(63,177,242,0.26)_0%,transparent_70%)]"></div>
                <div className="hero-aurora-c absolute bottom-[-18%] left-1/2 w-[48vw] h-[48vw] max-w-[680px] max-h-[680px] rounded-full blur-[100px] bg-[radial-gradient(circle,rgba(120,60,240,0.22)_0%,transparent_70%)]"></div>
                <div className="absolute inset-0 opacity-[0.5] [background-image:radial-gradient(rgba(99,32,238,0.10)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_75%)]"></div>
            </div>

            {/* Top bar: logo + nav + socials */}
            <header className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-10 pt-7 flex items-center justify-between gap-4">
                <button onClick={() => go(0)} className="block transition-transform hover:scale-105 active:scale-95 shrink-0 cursor-pointer">
                    <img src="/logo_latincode.png" alt="Latincode" className="h-9 md:h-11 w-auto object-contain" />
                </button>

                <nav className="hidden md:flex items-center gap-1 bg-white/80 backdrop-blur-md border border-brand-purple/10 shadow-[0_4px_16px_rgba(99,32,238,0.08)] rounded-full px-2 py-1.5">
                    {navLinks.map((link, idx) => (
                        <button
                            key={link.label}
                            onClick={() => go(idx)}
                            className={`px-4 py-2 rounded-full text-sm font-bold transition-all cursor-pointer ${current === idx ? 'bg-brand-purple text-white shadow-md shadow-brand-purple/25' : 'text-slate-600 hover:text-brand-purple hover:bg-brand-purple/5'}`}
                        >
                            {link.label}
                        </button>
                    ))}
                </nav>

                {/* Desktop socials */}
                <div className="hidden md:flex items-center gap-2.5 shrink-0">
                    {socials.map((s) => (
                        <a
                            key={s.label}
                            href={s.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={s.label}
                            className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-white border border-brand-purple/10 shadow-[0_4px_14px_rgba(99,32,238,0.10)] flex items-center justify-center text-brand-purple hover:bg-brand-purple hover:text-white hover:-translate-y-0.5 transition-all"
                        >
                            <i className={`fa-brands ${s.icon} text-lg`}></i>
                        </a>
                    ))}
                </div>
            </header>

            {/* Mobile social side drawer */}
            <div className="md:hidden">
                <button
                    onClick={() => setSocialOpen(true)}
                    aria-label="Abrir redes sociales"
                    style={{
                        transform: socialOpen ? 'translateY(-50%) translateX(100%)' : 'translateY(-50%) translateX(0)',
                        opacity: socialOpen ? 0 : 1,
                        pointerEvents: socialOpen ? 'none' : 'auto',
                    }}
                    className="fixed top-1/2 right-0 z-[130] flex flex-col items-center justify-center gap-1.5 w-9 h-24 rounded-l-2xl bg-brand-purple text-white shadow-[-10px_0_30px_rgba(99,32,238,0.35)] transition-all duration-500"
                >
                    <i className="fa-solid fa-chevron-left text-xs animate-pulse"></i>
                    <i className="fa-solid fa-share-nodes text-base"></i>
                </button>

                <div
                    onClick={() => setSocialOpen(false)}
                    style={{ opacity: socialOpen ? 1 : 0, pointerEvents: socialOpen ? 'auto' : 'none' }}
                    className="fixed inset-0 z-[125] bg-[#14121D]/40 backdrop-blur-sm transition-opacity duration-500"
                ></div>

                <div
                    style={{ transform: socialOpen ? 'translateY(-50%) translateX(0)' : 'translateY(-50%) translateX(100%)' }}
                    className="fixed top-1/2 right-0 z-[130] transition-transform duration-500 ease-[cubic-bezier(0.85,0,0.15,1)]"
                >
                    <div className="bg-white rounded-l-[2rem] shadow-[-20px_0_50px_rgba(99,32,238,0.2)] border-l border-y border-brand-purple/10 py-5 pl-5 pr-4 flex flex-col items-center gap-4">
                        <button
                            onClick={() => setSocialOpen(false)}
                            aria-label="Cerrar redes sociales"
                            className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors mb-1"
                        >
                            <i className="fa-solid fa-xmark"></i>
                        </button>
                        {socials.map((s) => (
                            <a
                                key={s.label}
                                href={s.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={s.label}
                                onClick={() => setSocialOpen(false)}
                                className="w-12 h-12 rounded-2xl bg-white border border-brand-purple/10 shadow-[0_4px_14px_rgba(99,32,238,0.12)] flex items-center justify-center text-brand-purple hover:bg-brand-purple hover:text-white transition-all"
                            >
                                <i className={`fa-brands ${s.icon} text-xl`}></i>
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            {/* Mobile nav */}
            <nav className="md:hidden relative z-20 w-full flex justify-center mt-4 px-6">
                <div className="flex items-center gap-1 bg-white/80 backdrop-blur-md border border-brand-purple/10 shadow-[0_4px_16px_rgba(99,32,238,0.08)] rounded-full px-1.5 py-1.5">
                    {navLinks.map((link, idx) => (
                        <button
                            key={link.label}
                            onClick={() => go(idx)}
                            className={`px-3.5 py-1.5 rounded-full text-[13px] font-bold transition-all cursor-pointer ${current === idx ? 'bg-brand-purple text-white shadow-md shadow-brand-purple/25' : 'text-slate-600 hover:text-brand-purple hover:bg-brand-purple/5'}`}
                        >
                            {link.label}
                        </button>
                    ))}
                </div>
            </nav>

            {/* Carousel viewport */}
            <div
                className="relative z-10 w-full"
                style={{ overflow: 'hidden', height: trackH ? `${trackH}px` : undefined, transition: 'height 0.5s cubic-bezier(0.7, 0, 0.2, 1)' }}
            >
                <div
                    ref={trackRef}
                    style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        width: `${total * 100}%`,
                        transform: `translateX(-${current * (100 / total)}%)`,
                        transition: 'transform 0.65s cubic-bezier(0.7, 0, 0.2, 1)',
                    }}
                >
                    {/* ---------- SLIDE 0: INICIO ---------- */}
                    <div style={{ width: `${100 / total}%` }} className="shrink-0 flex flex-col items-center justify-start text-center px-6 pt-4 md:pt-6 pb-14">
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-[900] leading-[1.02] tracking-tight md:tracking-tighter font-display text-[#14121D] max-w-4xl">
                            <span className="relative inline-block">
                                <span className="bg-clip-text text-transparent bg-gradient-to-br from-brand-purple to-brand-blue"> Soluciones </span>digitales
                            </span>
                            <br className="hidden md:block" /> para tu <span className="bg-clip-text text-transparent bg-gradient-to-br from-brand-purple to-brand-blue"> negocio </span>.
                        </h1>

                        <p className="mt-5 text-sm md:text-base text-slate-400 font-medium max-w-md">
                            Toca cualquiera de nuestros servicios para conocer más.
                        </p>

                        {/* Character stage with clickable service bubbles */}
                        <div className="relative mt-6 md:mt-2 w-full max-w-3xl md:max-w-4xl flex items-end justify-center">
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[62%] aspect-square rounded-full bg-[radial-gradient(circle,rgba(99,32,238,0.18)_0%,rgba(63,177,242,0.08)_45%,transparent_70%)] blur-2xl"></div>
                            <div className="absolute bottom-[2%] left-1/2 -translate-x-1/2 w-[46%] h-7 rounded-[50%] bg-brand-purple/15 blur-xl"></div>

                            {services.map((s, idx) => {
                                const st = bubbleStyles[s.variant];
                                return (
                                    <button
                                        key={s.title}
                                        type="button"
                                        onClick={() => setActive(idx)}
                                        aria-label={`Ver servicio: ${s.title}`}
                                        className={`hidden md:block absolute z-20 ${s.pos} ${s.float} cursor-pointer transition-transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-brand-purple/40 rounded-2xl`}
                                    >
                                        <div className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl ${s.tail} ${st.wrap}`}>
                                            <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs ${st.icon}`}>
                                                <i className={`fa-solid ${s.icon}`}></i>
                                            </span>
                                            <span className={`text-[13px] md:text-sm font-bold ${st.text}`}>{s.title}</span>
                                            <i className={`fa-solid fa-plus text-[9px] ml-0.5 ${s.variant === 'solid' ? 'text-white/70' : 'text-brand-purple/50'}`}></i>
                                        </div>
                                    </button>
                                );
                            })}

                            <img
                                src="/hero-3d.png"
                                alt="Desarrollador 3D - Latincode"
                                className="relative z-10 w-full h-auto object-contain origin-bottom scale-[1.18] md:scale-105 drop-shadow-[0_24px_45px_rgba(99,32,238,0.22)]"
                            />
                        </div>

                        {/* Mobile service grid */}
                        <div className="grid grid-cols-2 gap-3 w-full max-w-sm mx-auto mt-7 md:hidden">
                            {services.map((s, idx) => {
                                const st = bubbleStyles[s.variant];
                                return (
                                    <button
                                        key={s.title}
                                        type="button"
                                        onClick={() => setActive(idx)}
                                        aria-label={`Ver servicio: ${s.title}`}
                                        className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl w-full ${st.wrap} active:scale-95 transition-transform cursor-pointer`}
                                    >
                                        <span className={`w-8 h-8 shrink-0 rounded-lg flex items-center justify-center text-sm ${st.icon}`}>
                                            <i className={`fa-solid ${s.icon}`}></i>
                                        </span>
                                        <span className={`text-[13px] font-bold text-left leading-tight ${st.text}`}>{s.title}</span>
                                    </button>
                                );
                            })}
                        </div>

                        {/* CTA */}
                        <div className="mt-6 md:mt-4">
                            <a
                                href={socials[0].href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-3 bg-brand-purple hover:bg-brand-purple-dark text-white px-8 py-4 rounded-full text-base font-bold transition-all shadow-2xl shadow-brand-purple/30 hover:-translate-y-1 active:scale-95"
                            >
                                Contáctanos
                                <i className="fa-solid fa-arrow-right text-sm"></i>
                            </a>
                        </div>

                        {/* Tech strip */}
                        <div className="w-full max-w-4xl mt-10 md:mt-12">
                            <p className="text-[10px] font-mono-accent font-bold uppercase tracking-[0.3em] text-slate-400 mb-5">
                                Tecnologías que usamos
                            </p>
                            <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-4 md:gap-x-10">
                                {techs.map((t) => (
                                    <div key={t.name} className="group flex items-center gap-2.5 text-slate-400 hover:text-brand-purple transition-colors">
                                        <i className={`${t.icon} text-lg md:text-xl`}></i>
                                        <span className="text-xs md:text-sm font-bold tracking-tight">{t.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* ---------- SLIDE 1: NOSOTROS ---------- */}
                    <div style={{ width: `${100 / total}%` }} className="shrink-0 flex flex-col items-center justify-start text-center px-6 pt-6 md:pt-10 pb-14">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-brand-purple/12 shadow-[0_4px_16px_rgba(99,32,238,0.08)] text-brand-purple text-[10px] md:text-xs font-mono-accent font-bold uppercase tracking-[0.2em] mb-7">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-pulse"></span>
                            Nosotros
                        </div>

                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-[900] leading-[1.05] tracking-tight md:tracking-tighter font-display text-[#14121D] max-w-3xl">
                            Te ayudamos a mejorar {' '}
                            <span className="bg-clip-text text-transparent bg-gradient-to-br from-brand-purple to-brand-blue">tu negocio con IA</span>
                        </h2>

                        <p className="mt-6 text-base md:text-lg text-slate-500 font-medium max-w-2xl leading-relaxed">
                            En <span className="text-brand-purple font-bold">Latincode</span> impulsamos el futuro tecnológico desde Latinoamérica.
                            Creamos software y aplicaciones a medida, potenciadas con Inteligencia Artificial, para que tu
                            negocio crezca, automatice y destaque. Combinamos diseño, ingeniería y creatividad para resolver
                            problemas reales.
                        </p>

                        <div className="grid sm:grid-cols-3 gap-5 w-full max-w-4xl mt-12">
                            {values.map((v) => (
                                <div key={v.title} className="bg-white border border-brand-purple/10 rounded-3xl p-7 text-left shadow-[0_10px_30px_rgba(99,32,238,0.08)] hover:-translate-y-1.5 transition-transform">
                                    <div className="w-12 h-12 rounded-2xl bg-brand-purple/10 flex items-center justify-center text-brand-purple text-lg mb-5">
                                        <i className={`fa-solid ${v.icon}`}></i>
                                    </div>
                                    <h3 className="text-lg font-extrabold text-[#14121D] mb-2">{v.title}</h3>
                                    <p className="text-sm text-slate-500 font-medium leading-relaxed">{v.desc}</p>
                                </div>
                            ))}
                        </div>

                        <button onClick={() => go(2)} className="mt-11 inline-flex items-center gap-3 bg-brand-purple hover:bg-brand-purple-dark text-white px-8 py-4 rounded-full text-base font-bold transition-all shadow-2xl shadow-brand-purple/30 hover:-translate-y-1 active:scale-95 cursor-pointer">
                            Ver nuestros proyectos
                            <i className="fa-solid fa-arrow-right text-sm"></i>
                        </button>
                    </div>

                    {/* ---------- SLIDE 2: PROYECTOS ---------- */}
                    <div style={{ width: `${100 / total}%` }} className="shrink-0 flex flex-col items-center justify-start text-center px-6 pt-6 md:pt-10 pb-14">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-brand-purple/12 shadow-[0_4px_16px_rgba(99,32,238,0.08)] text-brand-purple text-[10px] md:text-xs font-mono-accent font-bold uppercase tracking-[0.2em] mb-7">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-pulse"></span>
                            Proyectos
                        </div>

                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-[900] leading-[1.05] tracking-tight md:tracking-tighter font-display text-[#14121D] max-w-3xl">
                            Proyectos que crean{' '}
                            <span className="bg-clip-text text-transparent bg-gradient-to-br from-brand-purple to-brand-blue">impacto real</span>
                        </h2>

                        <p className="mt-6 text-base md:text-lg text-slate-500 font-medium max-w-2xl leading-relaxed">
                            Una selección de nuestras creaciones donde el diseño se une con los datos y la IA para resolver problemas.
                        </p>

                        {/* Projects carousel */}
                        <div
                            className="w-full max-w-4xl mt-12"
                            onMouseEnter={() => { pausedRef.current = true; }}
                            onMouseLeave={() => { pausedRef.current = false; }}
                        >
                            <div className="w-full" style={{ overflow: 'hidden' }}>
                                <div
                                    style={{
                                        display: 'flex',
                                        alignItems: 'stretch',
                                        width: `${(projTotal * 100) / perView}%`,
                                        transform: `translateX(-${projIndex * (100 / projTotal)}%)`,
                                        transition: 'transform 0.6s cubic-bezier(0.7, 0, 0.2, 1)',
                                    }}
                                >
                                    {projects.map((p) => {
                                        const cardClass = "group relative w-full h-full bg-white border border-brand-purple/10 rounded-[2rem] p-7 text-left shadow-[0_10px_30px_rgba(99,32,238,0.08)] hover:border-brand-purple/30 transition-all overflow-hidden";
                                        const inner = (
                                            <>
                                                <div className="absolute top-0 right-0 p-6 opacity-[0.05] scale-150 rotate-12 group-hover:rotate-0 transition-transform duration-1000 pointer-events-none">
                                                    <i className={`fa-solid ${p.icon} text-[90px] text-brand-purple`}></i>
                                                </div>
                                                <div className="relative z-10">
                                                    <div className="w-14 h-14 rounded-2xl bg-brand-purple/10 flex items-center justify-center text-brand-purple text-xl mb-6 group-hover:bg-brand-purple group-hover:text-white transition-all">
                                                        <i className={`fa-solid ${p.icon}`}></i>
                                                    </div>
                                                    <h3 className="text-xl md:text-2xl font-extrabold text-[#14121D] mb-2 leading-tight">{p.title}</h3>
                                                    <p className="text-sm text-slate-500 font-medium leading-relaxed mb-5">{p.desc}</p>
                                                    <div className="flex flex-wrap gap-2 mb-6">
                                                        {p.tags.map((tag) => (
                                                            <span key={tag} className="text-[10px] font-bold uppercase tracking-widest text-slate-400 border border-slate-200 rounded-full px-3 py-1">{tag}</span>
                                                        ))}
                                                    </div>
                                                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                                                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Ver Demo</span>
                                                        <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-brand-purple group-hover:text-white transition-all">
                                                            <i className={`fa-solid ${p.video ? 'fa-play' : 'fa-arrow-right'} text-[12px]`}></i>
                                                        </div>
                                                    </div>
                                                </div>
                                            </>
                                        );

                                        return (
                                            <div key={p.title} style={{ width: `${100 / projTotal}%` }} className="shrink-0 flex px-2 md:px-3">
                                                {p.video ? (
                                                    <button
                                                        type="button"
                                                        onClick={() => setVideoOpen(p.video)}
                                                        aria-label={`Ver demo en video: ${p.title}`}
                                                        className={`${cardClass} cursor-pointer`}
                                                    >
                                                        {inner}
                                                    </button>
                                                ) : (
                                                    <a href={p.link} target="_blank" rel="noopener noreferrer" className={cardClass}>
                                                        {inner}
                                                    </a>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Carousel controls */}
                            <div className="flex items-center justify-center gap-5 mt-7">
                                <button
                                    onClick={() => setProjIndex((projIndex - 1 + (projMax + 1)) % (projMax + 1))}
                                    aria-label="Proyecto anterior"
                                    className="w-11 h-11 rounded-full bg-white border border-brand-purple/10 shadow-[0_4px_14px_rgba(99,32,238,0.10)] flex items-center justify-center text-brand-purple hover:bg-brand-purple hover:text-white transition-all active:scale-90 cursor-pointer"
                                >
                                    <i className="fa-solid fa-arrow-left"></i>
                                </button>

                                <div className="flex items-center gap-2">
                                    {Array.from({ length: projMax + 1 }).map((_, i) => (
                                        <button
                                            key={i}
                                            onClick={() => setProjIndex(i)}
                                            aria-label={`Ir a la posición ${i + 1}`}
                                            className="p-1 cursor-pointer"
                                        >
                                            <span className={`block h-2 rounded-full transition-all ${projIndex === i ? 'w-7 bg-brand-purple' : 'w-2 bg-brand-purple/25 hover:bg-brand-purple/50'}`}></span>
                                        </button>
                                    ))}
                                </div>

                                <button
                                    onClick={() => setProjIndex((projIndex + 1) % (projMax + 1))}
                                    aria-label="Proyecto siguiente"
                                    className="w-11 h-11 rounded-full bg-white border border-brand-purple/10 shadow-[0_4px_14px_rgba(99,32,238,0.10)] flex items-center justify-center text-brand-purple hover:bg-brand-purple hover:text-white transition-all active:scale-90 cursor-pointer"
                                >
                                    <i className="fa-solid fa-arrow-right"></i>
                                </button>
                            </div>
                        </div>

                        <a
                            href={socials[0].href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-11 inline-flex items-center gap-3 bg-brand-purple hover:bg-brand-purple-dark text-white px-8 py-4 rounded-full text-base font-bold transition-all shadow-2xl shadow-brand-purple/30 hover:-translate-y-1 active:scale-95"
                        >
                            Quiero un proyecto así
                            <i className="fa-solid fa-arrow-right text-sm"></i>
                        </a>
                    </div>
                </div>
            </div>

            {/* Service popup */}
            {service && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-[#14121D]/40 backdrop-blur-sm animate-fade-in" onClick={() => setActive(null)}></div>

                    <div className="hero-pop relative w-full max-w-md bg-white rounded-[2rem] shadow-[0_30px_80px_rgba(99,32,238,0.25)] overflow-hidden">
                        <div className="absolute top-0 right-0 w-40 h-40 bg-brand-purple/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl pointer-events-none"></div>

                        <button
                            onClick={() => setActive(null)}
                            aria-label="Cerrar"
                            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-all cursor-pointer z-10"
                        >
                            <i className="fa-solid fa-xmark"></i>
                        </button>

                        <div className="relative p-8 md:p-10">
                            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl mb-6 ${modalAccent[service.variant]}`}>
                                <i className={`fa-solid ${service.icon}`}></i>
                            </div>

                            <span className="text-[10px] font-mono-accent font-bold uppercase tracking-[0.25em] text-brand-purple/60">Servicio</span>
                            <h3 className="text-2xl md:text-3xl font-[900] tracking-tight text-[#14121D] mt-1 mb-4 font-display">{service.title}</h3>
                            <p className="text-slate-500 font-medium leading-relaxed">{service.desc}</p>

                            <a
                                href={socials[0].href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-7 inline-flex items-center gap-3 bg-brand-purple hover:bg-brand-purple-dark text-white px-6 py-3.5 rounded-full text-sm font-bold transition-all shadow-lg shadow-brand-purple/30 hover:-translate-y-0.5 active:scale-95"
                            >
                                Quiero este servicio
                                <i className="fa-solid fa-arrow-right text-xs"></i>
                            </a>
                        </div>
                    </div>
                </div>
            )}

            {/* Video demo viewer */}
            {videoOpen && (
                <div className="fixed inset-0 z-[210] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-[#0A0910]/70 backdrop-blur-sm animate-fade-in" onClick={() => setVideoOpen(null)}></div>

                    <div className="hero-pop relative w-full max-w-lg bg-[#0A0910] rounded-[1.5rem] overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.5)] border border-white/10">
                        <div className="flex items-center justify-between px-5 py-3 border-b border-white/10">
                            <span className="flex items-center gap-2 text-white/80 text-xs font-mono-accent font-bold uppercase tracking-[0.2em]">
                                <i className="fa-solid fa-diagram-project text-brand-blue"></i>
                                Demo · Automatización N8N
                            </span>
                            <button
                                onClick={() => setVideoOpen(null)}
                                aria-label="Cerrar video"
                                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/70 hover:text-white transition-all cursor-pointer"
                            >
                                <i className="fa-solid fa-xmark"></i>
                            </button>
                        </div>
                        <video
                            src={videoOpen}
                            controls
                            autoPlay
                            playsInline
                            className="w-full h-auto max-h-[65vh] bg-black block"
                        />
                    </div>
                </div>
            )}
        </section>
    );
};
