"use client";

import React, { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { SuccessModal } from '../modals/SuccessModal';

export const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        project: 'Desarrollo Web / Móvil',
        message: ''
    });
    const [loading, setLoading] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            if (!supabase) {
                throw new Error('Supabase client is not initialized. Please check environment variables.');
            }
            const { error: submitError } = await supabase
                .from('contacts')
                .insert([
                    {
                        name: formData.name,
                        email: formData.email,
                        project_type: formData.project,
                        message: formData.message
                    }
                ]);

            if (submitError) throw submitError;

            setIsModalOpen(true);
            setFormData({ name: '', email: '', project: 'Desarrollo Web / Móvil', message: '' });
            
        } catch (err) {
            console.error('Error submitting form:', err);
            setError('Hubo un error al enviar tu mensaje. Por favor intenta de nuevo.');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <section id="contacto" className="relative py-24 md:py-32 bg-white overflow-hidden">
            {/* Ambient Effects */}
            <div className="ambient-glow bg-brand-purple w-[600px] h-[600px] -top-32 -right-32 opacity-[0.05]"></div>
            <div className="ambient-glow bg-blue-300 w-[500px] h-[500px] bottom-0 -left-20 opacity-[0.03]"></div>

            <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    
                    {/* Text Content */}
                    <div className="space-y-8 text-center md:text-left">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-purple/5 border border-brand-purple/10 text-brand-purple text-xs font-bold uppercase tracking-widest">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-purple animate-pulse"></span>
                            Hablemos
                        </div>
                        <h2 className="text-4xl md:text-6xl font-[900] leading-tight tracking-tighter font-display text-gradient">
                            ¿Tienes una idea? <br className="hidden md:block"/>
                            Hagámosla realidad.
                        </h2>
                        <p className="text-lg text-slate-500 font-medium leading-relaxed max-w-lg mx-auto md:mx-0">
                            Estamos listos para potenciar tu negocio con soluciones de software a medida e Inteligencia Artificial. Cuéntanos sobre tu proyecto.
                        </p>

                        <div className="space-y-6 pt-4">
                            <div className="flex items-center gap-5 justify-center md:justify-start group">
                                <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-brand-purple text-2xl group-hover:bg-brand-purple group-hover:text-white transition-all shadow-sm">
                                    <i className="fa-brands fa-tiktok"></i>
                                </div>
                                <a href="https://www.tiktok.com/@latin.code?_r=1&_t=ZS-94HeCXKUv8E" target="_blank" rel="noopener noreferrer">
                                    <p className="text-[11px] font-black uppercase tracking-widest text-slate-400 group-hover:text-brand-purple transition-colors">TikTok</p>
                                    <p className="text-slate-900 text-lg font-bold">@latin.code</p>
                                </a>
                            </div>
                            <div className="flex items-center gap-5 justify-center md:justify-start group">
                                <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-brand-purple text-2xl group-hover:bg-brand-purple group-hover:text-white transition-all shadow-sm">
                                    <i className="fa-brands fa-instagram"></i>
                                </div>
                                <a href="https://www.instagram.com/latin.code?igsh=MXhoZmhjNWo3em50NA==" target="_blank" rel="noopener noreferrer">
                                    <p className="text-[11px] font-black uppercase tracking-widest text-slate-400 group-hover:text-brand-purple transition-colors">Instagram</p>
                                    <p className="text-slate-900 text-lg font-bold">@latin.code</p>
                                </a>
                            </div>
                            <div className="flex items-center gap-5 justify-center md:justify-start group">
                                <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-brand-purple text-2xl group-hover:bg-brand-purple group-hover:text-white transition-all shadow-sm">
                                    <i className="fa-solid fa-location-dot"></i>
                                </div>
                                <div>
                                    <p className="text-[11px] font-black uppercase tracking-widest text-slate-400">Ubicación</p>
                                    <p className="text-slate-900 text-lg font-bold">Bogotá, Colombia</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-[#5b25e5] p-8 md:p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
                        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-white/60 ml-1">Nombre</label>
                                    <input 
                                        type="text" 
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="Tu nombre"
                                        className="w-full bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white transition-all"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-white/60 ml-1">Email</label>
                                    <input 
                                        type="email" 
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="tu@email.com"
                                        className="w-full bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white transition-all"
                                    />
                                </div>
                            </div>
                            
                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase tracking-widest text-white/60 ml-1">Proyecto</label>
                                <select 
                                    name="project"
                                    value={formData.project}
                                    onChange={handleChange}
                                    className="w-full bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white transition-all appearance-none cursor-pointer"
                                >
                                    <option className="bg-[#5b25e5]">Desarrollo Web / Móvil</option>
                                    <option className="bg-[#5b25e5]">Inteligencia Artificial</option>
                                    <option className="bg-[#5b25e5]">Automatización N8N</option>
                                    <option className="bg-[#5b25e5]">Otro proyecto</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase tracking-widest text-white/60 ml-1">Mensaje</label>
                                <textarea 
                                    rows="4" 
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    placeholder="Cuéntanos más sobre tu idea..."
                                    className="w-full bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white transition-all resize-none"
                                ></textarea>
                            </div>

                            <button 
                                type="submit"
                                disabled={loading}
                                className="w-full bg-white text-[#5b25e5] py-5 rounded-2xl font-bold hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl flex items-center justify-center gap-3 group/btn disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? 'Enviando...' : 'Enviar Mensaje'}
                                {!loading && <i className="fa-solid fa-paper-plane text-sm transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1"></i>}
                            </button>

                            {error && (
                                <p className="text-center text-red-300 text-sm font-medium">
                                    {error}
                                </p>
                            )}
                        </form>

                        {/* Decorative background circle */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                    </div>

                </div>
            </div>

            <SuccessModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
            />
        </section>
    );
};
