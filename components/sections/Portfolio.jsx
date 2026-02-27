import React from 'react';

export const Portfolio = () => {
    const projects = [
        {
            title: "Escaner de precios con inteligencia artificial",
            desc: "Aplicación móvil que escanea precios de productos en un supermercado.",
            icon: "fa-boxes-stacked",
            tags: ["React Native", "Supabase", "IA"],
            color: "from-brand-purple to-indigo-600",
            link: "https://www.pareai.co/"
        },
        {
            title: "Data Extractor XLSX Pro",
            desc: "Motor de procesamiento masivo capaz de transformar archivos .xlsx en registros para análisis.",
            icon: "fa-file-excel",
            tags: ["Node.js", "Data Science"],
            color: "from-blue-500 to-cyan-400",
            link: "https://hermes2.invias.gov.co/Accidentalidad/"
        },
        {
            title: "Sistema de Inventarios para empresa mobiliario",
            desc: "Aplicación web que permite gestionar inventarios de una empresa de mobiliario.",
            icon: "fa-earth-americas",
            tags: ["Three.js", "3D"],
            color: "from-amber-400 to-orange-500",
            link: "http://207.180.233.14/auth"
        }
    ];

    return (
        <section id="proyectos" className="relative py-20 md:py-32 bg-[#fafafa] overflow-hidden">
            {/* Ambient background glows for section depth - Matching Services */}
            <div className="ambient-glow bg-brand-purple w-[600px] h-[600px] -top-32 -left-32 opacity-[0.05]"></div>
            <div className="ambient-glow bg-blue-300 w-[500px] h-[500px] bottom-0 -right-20 opacity-[0.03]"></div>
            
            <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
                {/* Header - Matching Services Layout */}
                <div className="grid lg:grid-cols-2 gap-10 md:gap-16 mb-16 md:mb-20 items-end">
                    <div className="space-y-4 md:space-y-6 text-center md:text-left">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-purple/5 border border-brand-purple/10 text-brand-purple text-[10px] md:text-xs font-bold uppercase tracking-widest">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-purple animate-pulse"></span>
                            Proyectos Destacados
                        </div>
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-[900] leading-tight tracking-tighter font-display text-gradient">
                            Nuestros proyectos <br className="hidden md:block"/>
                            crean impacto real
                        </h2>
                    </div>
                    <p className="text-base md:text-lg text-slate-500 max-w-xl font-medium leading-relaxed mb-2 text-center md:text-left mx-auto md:mx-0">
                        Una selección de nuestras creaciones donde el diseño se une con la  de datos para resolver problemas.
                    </p>
                </div>

                {/* Grid Container - Using Glass-card and Services patterns */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, idx) => {
                        const CardWrapper = project.link ? 'a' : 'div';
                        const extraProps = project.link ? { href: project.link, target: "_blank", rel: "noopener noreferrer" } : {};
                        
                        return (
                            <CardWrapper 
                                key={idx} 
                                {...extraProps}
                                className="glass-card p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] relative overflow-hidden group hover:-translate-y-2 transition-all duration-500 shadow-xl flex flex-col justify-between cursor-pointer"
                            >
                                {/* Decorative background icon - Matching Services style */}
                                <div className="absolute top-0 right-0 p-8 opacity-[0.03] md:opacity-5 scale-125 md:scale-150 rotate-12 group-hover:rotate-0 transition-transform duration-1000 pointer-events-none">
                                    <i className={`fa-solid ${project.icon} text-[100px] text-slate-900`}></i>
                                </div>

                                <div className="relative z-10 flex flex-col h-full space-y-6">
                                    {/* Icon container matching services */}
                                    <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-brand-purple/10 flex items-center justify-center text-brand-purple text-xl md:text-2xl group-hover:bg-brand-purple group-hover:text-white transition-all shadow-inner">
                                        <i className={`fa-solid ${project.icon}`}></i>
                                    </div>

                                    <div className="space-y-3">
                                        <h4 className="text-xl md:text-2xl font-extrabold tracking-tight text-slate-900 leading-tight">
                                            {project.title}
                                        </h4>
                                        <p className="text-slate-600 text-sm md:text-base font-medium leading-relaxed">
                                            {project.desc}
                                        </p>
                                    </div>
                                </div>

                                {/* Action Link - Consistency with modern UX */}
                                <div className="relative z-10 mt-6 pt-4 border-t border-slate-100/50 flex items-center justify-between">
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{project.link ? 'Ver Demo' : 'Ver Caso'}</span>
                                    <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-brand-purple group-hover:text-white transition-all shadow-sm">
                                        <i className="fa-solid fa-arrow-right text-[12px]"></i>
                                    </div>
                                </div>
                            </CardWrapper>
                        );
                    })}
                </div>

            </div>
        </section>
    );
};
