import React from 'react';
import { SectionDivider } from '../ui/SectionDivider';

export const Portfolio = () => {
    const projects = [
        {
            number: "01",
            title: "Escaner de precios con inteligencia artificial",
            desc: "Aplicación móvil que escanea precios de productos en un supermercado.",
            icon: "fa-boxes-stacked",
            tags: ["React Native", "Supabase", "IA"],
            link: "https://www.pareai.co/"
        },
        {
            number: "02",
            title: "Sistema de Inventarios para empresa mobiliario",
            desc: "Aplicación web que permite gestionar inventarios de una empresa de mobiliario.",
            icon: "fa-earth-americas",
            tags: ["Three.js", "3D"],
            link: "https://jiracontrol.lat/auth"
        }
    ];

    return (
        <>
            <SectionDivider fill="#0A0910" />
            <section id="proyectos" className="grain relative py-20 md:py-32 bg-ink overflow-hidden">
                <div className="ambient-glow bg-brand-purple w-[600px] h-[600px] -top-32 -left-32 opacity-[0.18]"></div>
                <div className="ambient-glow bg-brand-blue w-[500px] h-[500px] bottom-0 -right-20 opacity-[0.12]"></div>

                <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
                    {/* Header */}
                    <div className="grid lg:grid-cols-2 gap-10 md:gap-16 mb-16 md:mb-20 items-end">
                        <div className="space-y-4 md:space-y-6 text-center md:text-left">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-purple/10 border border-brand-purple/30 text-brand-blue text-[10px] md:text-xs font-mono-accent font-bold uppercase tracking-widest">
                                <span className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-pulse"></span>
                                02 — Proyectos Destacados
                            </div>
                            <h2 className="text-3xl md:text-5xl lg:text-6xl font-[900] leading-tight tracking-tighter font-display text-white">
                                Nuestros proyectos <br className="hidden md:block" />
                                crean impacto real
                            </h2>
                        </div>
                        <p className="text-base md:text-lg text-white/60 max-w-xl font-medium leading-relaxed mb-2 text-center md:text-left mx-auto md:mx-0">
                            Una selección de nuestras creaciones donde el diseño se une con los datos para resolver problemas.
                        </p>
                    </div>

                    {/* Case study rows */}
                    <div className="flex flex-col gap-6 md:gap-8">
                        {projects.map((project, idx) => {
                            const CardWrapper = project.link ? 'a' : 'div';
                            const extraProps = project.link ? { href: project.link, target: "_blank", rel: "noopener noreferrer" } : {};
                            const reversed = idx % 2 === 1;

                            return (
                                <CardWrapper
                                    key={idx}
                                    {...extraProps}
                                    className={`panel-dark group relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] flex flex-col ${reversed ? 'md:flex-row-reverse' : 'md:flex-row'} items-stretch hover:-translate-y-1.5 hover:border-brand-purple/50 transition-all duration-500 shadow-xl cursor-pointer`}
                                >
                                    {/* Number + icon block */}
                                    <div className="relative flex md:flex-col items-center md:items-start justify-between md:justify-center gap-4 p-8 md:p-10 md:w-64 shrink-0 border-b md:border-b-0 border-ink-line overflow-hidden">
                                        <div className="absolute -bottom-6 -right-4 opacity-[0.06] scale-150 group-hover:rotate-6 transition-transform duration-1000 pointer-events-none">
                                            <i className={`fa-solid ${project.icon} text-[110px] text-white`}></i>
                                        </div>
                                        <span className="font-mono-accent text-4xl md:text-6xl font-bold text-white/15 group-hover:text-brand-purple/40 transition-colors">{project.number}</span>
                                        <div className="relative z-10 w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-brand-purple/15 flex items-center justify-center text-brand-blue text-lg md:text-xl group-hover:bg-brand-purple group-hover:text-white transition-all">
                                            <i className={`fa-solid ${project.icon}`}></i>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="relative z-10 flex flex-col justify-center gap-4 p-8 md:p-10 flex-1">
                                        <div className="space-y-3">
                                            <h4 className="text-xl md:text-3xl font-extrabold tracking-tight text-white leading-tight">
                                                {project.title}
                                            </h4>
                                            <p className="text-white/60 text-sm md:text-base font-medium leading-relaxed max-w-lg">
                                                {project.desc}
                                            </p>
                                        </div>

                                        <div className="flex flex-wrap gap-2 pt-1">
                                            {project.tags.map((tag) => (
                                                <span key={tag} className="text-[10px] font-bold uppercase tracking-widest text-white/50 border border-ink-line rounded-full px-3 py-1">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Action */}
                                    <div className="relative z-10 flex md:flex-col items-center justify-between md:justify-center gap-3 p-8 md:p-10 md:w-40 shrink-0 border-t md:border-t-0 md:border-l border-ink-line">
                                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">{project.link ? 'Ver Demo' : 'Ver Caso'}</span>
                                        <div className="w-11 h-11 rounded-full bg-white/5 border border-ink-line flex items-center justify-center group-hover:bg-brand-purple group-hover:border-brand-purple group-hover:text-white transition-all">
                                            <i className="fa-solid fa-arrow-right text-[13px] text-white/70 group-hover:text-white"></i>
                                        </div>
                                    </div>
                                </CardWrapper>
                            );
                        })}
                    </div>

                </div>
            </section>
        </>
    );
};
