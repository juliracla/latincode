import React from 'react';
import { SectionDivider } from '../ui/SectionDivider';

export const Services = () => {
    return (
        <>
            <SectionDivider fill="#6320EE" />
            <section id="servicios" className="grain relative py-16 md:py-24 bg-brand-purple overflow-hidden">
                {/* Depth gradient + ambient glows */}
                <div className="absolute inset-0 bg-gradient-to-br from-brand-purple via-brand-purple to-brand-purple-dark"></div>
                <div className="ambient-glow bg-ink w-[600px] h-[600px] -bottom-32 -right-32 opacity-[0.18]"></div>
                <div className="ambient-glow bg-brand-blue w-[500px] h-[500px] top-40 -left-20 opacity-[0.15]"></div>

                <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-10 md:gap-16 mb-16 md:mb-20 items-end">
                        <div className="space-y-4 md:space-y-6 text-center md:text-left">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ink/25 border border-white/20 text-white text-[10px] md:text-xs font-mono-accent font-bold uppercase tracking-widest animate-fade-in">
                                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                                01 — Servicios
                            </div>
                            <h2 className="text-3xl md:text-5xl lg:text-6xl font-[900] leading-tight tracking-tighter font-display text-white animate-fade-in delay-100">
                                Innovación constante<br className="hidden md:block" />
                                en tres pilares clave
                            </h2>
                        </div>
                        <p className="text-base md:text-lg text-white/70 max-w-xl font-medium leading-relaxed mb-2 opacity-0 animate-fade-in delay-200 text-center md:text-left mx-auto md:mx-0">
                            Latincode transforma la visión de tu negocio a través de arquitecturas tecnológicas de vanguardia, donde la Inteligencia Artificial es el motor principal.
                        </p>
                    </div>

                    {/* Service cards - bordered dark panels on purple block */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">

                        <div className="panel-dark p-8 md:p-12 rounded-[2rem] md:rounded-[2.5rem] relative overflow-hidden group hover:-translate-y-2 transition-all duration-500 shadow-2xl opacity-0 animate-fade-in delay-300">
                            <div className="absolute top-0 right-0 p-8 md:p-10 opacity-[0.06] scale-125 md:scale-150 rotate-12 group-hover:rotate-0 transition-transform duration-1000">
                                <i className="fa-solid fa-cloud-arrow-up text-[100px] md:text-[120px] text-brand-blue"></i>
                            </div>

                            <div className="relative z-10 flex flex-col h-full space-y-8 md:space-y-10 items-center md:items-start text-center md:text-left">
                                <div className="flex items-center justify-between w-full">
                                    <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-brand-purple/20 flex items-center justify-center text-brand-blue text-xl md:text-2xl group-hover:bg-brand-purple group-hover:text-white transition-all">
                                        <i className="fa-solid fa-rocket"></i>
                                    </div>
                                    <span className="font-mono-accent text-white/20 text-3xl md:text-4xl font-bold hidden md:block">01</span>
                                </div>

                                <div className="space-y-3 md:space-y-4">
                                    <h3 className="text-2xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
                                        Aplicaciones Escalables web y moviles
                                        <span className="text-brand-blue"> con IA</span>
                                    </h3>
                                    <p className="text-white/60 text-sm md:text-lg font-medium max-w-md">
                                        Creamos ecosistemas digitales diseñados para crecer, con arquitecturas robustas que integran motores de IA para automatizar procesos críticos.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="panel-dark p-8 rounded-[2rem] md:rounded-[2.5rem] relative overflow-hidden group hover:-translate-y-2 transition-all duration-500 shadow-2xl opacity-0 animate-fade-in delay-400">
                            <div className="absolute -bottom-8 -right-8 opacity-[0.05] scale-125 md:scale-150 group-hover:scale-110 transition-transform duration-1000">
                                <i className="fa-solid fa-robot text-[140px] md:text-[180px] text-white"></i>
                            </div>

                            <div className="relative z-10 flex flex-col h-full space-y-8 items-center md:items-start text-center md:text-left">
                                <div className="flex items-center justify-between w-full">
                                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-brand-purple/20 flex items-center justify-center text-brand-blue text-lg md:text-xl group-hover:bg-brand-purple group-hover:text-white transition-all">
                                        <i className="fa-solid fa-brain"></i>
                                    </div>
                                    <span className="font-mono-accent text-white/20 text-3xl md:text-4xl font-bold hidden md:block">02</span>
                                </div>

                                <div className="space-y-3 md:space-y-4">
                                    <h3 className="text-xl md:text-2xl font-extrabold tracking-tight text-white">
                                        Agentes de IA <br />Autónomos con N8N
                                    </h3>
                                    <p className="text-white/60 text-[13px] md:text-sm font-medium">
                                        Implementamos sistemas inteligentes capaces de razonar, planificar y ejecutar tareas de forma autónoma en tu flujo de trabajo.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Banner - ink block for two-tone punch */}
                    <div className="bg-ink p-8 md:p-12 rounded-[2rem] md:rounded-[2.5rem] relative overflow-hidden group hover:shadow-2xl transition-all duration-500 opacity-0 animate-fade-in delay-600">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>

                        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between h-full gap-8 md:gap-0 text-center md:text-left">
                            <div className="space-y-4 md:space-y-6">
                                <h3 className="text-2xl md:text-4xl font-extrabold text-white leading-tight">
                                    ¿Tienes un proyecto <br className="hidden md:block" />
                                    en mente?
                                </h3>
                                <p className="text-white/60 text-sm md:text-lg font-medium max-w-xs mx-auto md:mx-0">
                                    Hablemos sobre cómo la IA puede exponenciar tus resultados.
                                </p>
                            </div>
                            <a href="#contacto" className="bg-brand-purple text-white px-10 py-5 rounded-2xl md:rounded-full font-bold hover:bg-brand-purple-dark hover:scale-105 active:scale-95 transition-all shadow-xl flex items-center justify-center gap-3 group/btn cursor-pointer">
                                <span className="uppercase tracking-widest text-xs">Comenzar</span>
                                <i className="fa-solid fa-arrow-right text-lg md:text-xl transition-transform group-hover/btn:translate-x-1"></i>
                            </a>
                        </div>
                    </div>

                </div>
            </section>
        </>
    );
};
