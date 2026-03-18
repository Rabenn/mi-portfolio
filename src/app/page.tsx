"use client"
import React, { useRef } from 'react';
import { motion, Variants } from 'framer-motion';
import { 
  Github, Mail, Terminal, Database, Layout, 
  BookOpen, Award, MapPin, Car, Globe, 
  Shield, Zap, ExternalLink, Gamepad2, Code2,
  ChevronRight, Sparkles, Linkedin
} from 'lucide-react';

const proyectos = [
  {
    title: "Gestor de Inventario ERP",
    desc: "Sistema integral desarrollado en Java para la gestión de existencias, con conectividad JDBC y triggers en MySQL para automatización de stock.",
    tech: ["Java", "MySQL", "JDBC"],
    icon: <Database className="text-blue-400" />,
    img: "https://images.unsplash.com/photo-1551288049-bbbda540d3b9?q=80&w=500",
    link: "https://github.com/Rabenn/proyecto-java-erp" 
  },
  {
    title: "Simulador 3D Unity",
    desc: "Entorno interactivo multiplataforma. Implementación de controladores de personajes en C# y optimización de renderizado para escritorio.",
    tech: ["Unity", "C#", "Cross-Platform"],
    icon: <Gamepad2 className="text-purple-400" />,
    img: "https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?q=80&w=500",
    link: "https://github.com/Rabenn/unity-sim"
  },
  {
    title: "Dashboard de Rendimiento",
    desc: "Panel de control moderno con visualización de datos en tiempo real, utilizando arquitecturas de componentes reactivos y Next.js.",
    tech: ["Next.js", "TypeScript", "Tailwind"],
    icon: <Layout className="text-emerald-400" />,
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=500",
    link: "https://github.com/Rabenn/next-dashboard"
  },
  {
    title: "Herramienta de Sistemas C",
    desc: "Software de bajo nivel para la monitorización de procesos y gestión de hilos, desarrollado bajo estándares POSIX en entornos Linux.",
    tech: ["C", "Linux", "Scripts"],
    icon: <Code2 className="text-orange-400" />,
    img: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=500",
    link: "https://github.com/Rabenn/c-monitor"
  }
];

export default function Portfolio() {
  const scrollRef = useRef(null);

  const fadeIn: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.8, ease: "easeOut" }
    })
  };

  const duplicatedProyectos = [...proyectos, ...proyectos];

  return (
    <div className="relative min-h-screen bg-[#020202] text-gray-200 overflow-x-hidden font-sans">
      
      {/* 1. FONDO DE NEBULOSA MEJORADO */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Nebulosa Principal */}
        <div className="absolute top-[-10%] left-[-5%] w-[60%] h-[60%] bg-indigo-600/20 blur-[140px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[50%] h-[50%] bg-purple-600/15 blur-[140px] rounded-full" />
        {/* Estrellas */}
        {[...Array(30)].map((_, i) => (
          <div key={i} className="absolute bg-white rounded-full opacity-30 animate-pulse"
            style={{
              width: Math.random() * 2 + 1 + 'px',
              height: Math.random() * 2 + 1 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animationDuration: Math.random() * 3 + 2 + 's'
            }}
          />
        ))}
      </div>

      <main className="relative z-10 max-w-6xl mx-auto px-8 space-y-32 pb-20">
        
        {/* 2. HERO SECTION */}
        <header className="pt-32 flex flex-col md:flex-row items-center gap-12 border-b border-white/5 pb-20">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="shrink-0">
            <div className="w-44 h-44 rounded-full border-2 border-indigo-500 p-1.5 shadow-[0_0_50px_rgba(79,70,229,0.3)] bg-gradient-to-tr from-indigo-500/20 to-transparent">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=300&h=300" 
                alt="Rubén Luna Gómez" 
                className="w-full h-full rounded-full object-cover grayscale transition-all duration-700 hover:grayscale-0"
              />
            </div>
          </motion.div>

          <div className="text-center md:text-left">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[9px] uppercase font-black tracking-[0.2em] mb-6">
              <Sparkles size={10} /> Full Stack Journey
            </motion.div>
            <motion.h1 custom={1} variants={fadeIn} initial="hidden" animate="visible" className="text-7xl md:text-9xl font-black tracking-tighter text-white italic uppercase leading-none">
              RUBÉN <span className="text-indigo-500">LUNA</span>
            </motion.h1>
            <motion.p custom={2} variants={fadeIn} initial="hidden" animate="visible" className="text-xl text-gray-400 mt-6 max-w-xl font-light leading-relaxed">
              Desarrollador Multiplataforma junior. Especialista en arquitecturas de software eficientes y diseño funcional.
            </motion.p>
            
            <motion.div custom={3} variants={fadeIn} initial="hidden" animate="visible" className="flex flex-wrap gap-4 mt-8 justify-center md:justify-start">
              <div className="group flex items-center gap-2 px-5 py-2.5 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all">
                <MapPin size={14} className="text-indigo-500"/>
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-300">Miranda de Ebro</span>
              </div>
              <div className="group flex items-center gap-2 px-5 py-2.5 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all">
                <Car size={14} className="text-indigo-500"/>
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-300">Coche propio</span>
              </div>
              <a href="https://github.com/Rabenn" target="_blank" className="flex items-center gap-2 px-5 py-2.5 bg-white/10 border border-white/20 rounded-full hover:bg-white/20 transition-all group shadow-lg">
                <Github size={14} className="text-white group-hover:scale-110 transition-transform"/>
                <span className="text-[10px] font-bold uppercase tracking-widest text-white">GitHub</span>
              </a>
              <a 
                href="https://www.linkedin.com/in/rubén-luna-gómez" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 bg-[#0077b5] text-white rounded-full shadow-[0_0_30px_rgba(0,119,181,0.5)] hover:scale-105 transition-transform"
              >
                <Linkedin size={14} />
                <span className="text-[10px] font-black uppercase tracking-widest text-white">LinkedIn</span>
              </a>
            </motion.div>
          </div>
        </header>

        {/* 3. CARRUSEL ARRASTRABLE (DRAGGABLE) */}
        <section className="py-10 overflow-hidden cursor-grab active:cursor-grabbing" ref={scrollRef}>
          <div className="space-y-2 mb-16 px-4">
            <h2 className="text-[10px] uppercase tracking-[0.6em] text-indigo-500 font-black italic">Showcase</h2>
            <p className="text-2xl font-bold text-white tracking-tighter">Proyectos Seleccionados (Arrastra para explorar)</p>
          </div>

          <motion.div 
            className="flex gap-8 px-4 w-max"
            drag="x"
            dragConstraints={{ left: -2000, right: 0 }} // Ajusta según el número de proyectos
            whileTap={{ cursor: "grabbing" }}
          >
            {duplicatedProyectos.map((p, i) => (
              <motion.a 
                key={i} 
                href={p.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-[380px] shrink-0 bg-[#0a0a0a]/80 backdrop-blur-md border border-white/10 rounded-[2.5rem] overflow-hidden group hover:border-indigo-500/50 hover:bg-[#111111] transition-all duration-500 block pointer-events-auto"
                whileHover={{ y: -10 }}
              >
                <div className="h-48 overflow-hidden relative">
                  <img src={p.img} alt={p.title} className="w-full h-full object-cover opacity-40 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700" />
                  <div className="absolute top-6 right-6 p-2 bg-black/50 backdrop-blur-md rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ExternalLink size={14} className="text-indigo-400" />
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-4 text-white font-bold tracking-tight">
                    <div className="p-2 bg-indigo-500/10 rounded-lg group-hover:bg-indigo-500/20 transition-colors">{p.icon}</div>
                    <h3 className="text-lg uppercase tracking-tighter">Rubén Luna Gómez</h3>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed mb-6 h-12 overflow-hidden">{p.desc}</p>
                  <div className="flex gap-2 flex-wrap border-t border-white/10 pt-6">
                    {p.tech.map((t, idx) => (
                      <span key={idx} className="text-[8px] font-black text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-full border border-indigo-500/20 uppercase tracking-widest">{t}</span>
                    ))}
                  </div>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </section>

        {/* 4. TRAYECTORIA ACADÉMICA */}
        <section id="trayectoria" className="grid grid-cols-1 lg:grid-cols-2 gap-24 py-20 border-t border-white/5">
          <div className="space-y-12 text-white font-bold">
            <h2 className="text-xs uppercase tracking-[0.4em] text-indigo-500 font-black mb-12 flex items-center gap-4"><BookOpen size={18}/> Formación</h2>
            <div className="space-y-10 border-l-2 border-indigo-500/20 pl-8 ml-2">
              <div className="relative group">
                <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-[#020202] border-2 border-indigo-500 shadow-[0_0_20px_rgba(79,70,229,0.5)]"></div>
                <h4 className="font-black text-xl leading-tight uppercase tracking-tighter">G.S. Desarrollo de Aplicaciones Multiplataforma</h4>
                <p className="text-indigo-400 text-[10px] font-black mt-2 uppercase tracking-[0.2em]">CIFP Ciudad Jardín | 2024 — ACTUALIDAD</p>
              </div>
              <div className="relative group opacity-50">
                <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-[#020202] border-2 border-gray-700"></div>
                <h4 className="font-bold text-lg leading-tight uppercase tracking-tight text-gray-400">Bachillerato Tecnológico</h4>
                <p className="text-[9px] text-gray-600 mt-1 uppercase tracking-widest italic font-bold">Miranda / Vitoria | 2021 — 2024</p>
              </div>
            </div>
          </div>

          <div className="space-y-12">
            <h2 className="text-xs uppercase tracking-[0.4em] text-indigo-500 font-black mb-12 flex items-center gap-4 text-white font-bold tracking-widest uppercase italic"><Award size={18}/> Certificaciones Google</h2>
            <div className="grid gap-4">
              {[
                { name: "Ciberseguridad en el Teletrabajo", icon: <Shield size={16} className="text-emerald-500"/> },
                { name: "Transformación Digital para el Empleo", icon: <Zap size={16} className="text-yellow-500"/> },
                { name: "Competencias Digitales Avanzadas", icon: <Globe size={16} className="text-blue-500"/> }
              ].map((cert, i) => (
                <div key={i} className="flex items-center gap-4 p-5 bg-white/[0.03] border border-white/10 rounded-2xl hover:bg-white/5 transition-all group">
                  <div className="bg-black/50 p-2.5 rounded-xl border border-white/10 group-hover:text-indigo-400 transition-colors">{cert.icon}</div>
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest font-bold">{cert.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. CONTACTO */}
        <section className="py-20 text-center space-y-10">
          <p className="text-4xl md:text-6xl font-black text-white tracking-tighter italic uppercase">¿Hablamos de tu próximo <br /> <span className="text-indigo-500 font-black">gran proyecto?</span></p>
          <div className="flex flex-wrap justify-center gap-6 pt-4">
            <a href="mailto:rubenxioluna@gmail.com" className="group relative flex items-center gap-3 px-8 py-4 bg-indigo-600 text-white rounded-full font-bold uppercase text-xs tracking-widest transition-all hover:scale-105 active:scale-95 shadow-xl">
              Enviar Email <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <div className="flex items-center gap-6 px-8 border border-white/10 rounded-full bg-white/5 backdrop-blur-md">
               <a href="https://github.com/Rabenn" target="_blank" className="text-gray-400 hover:text-white transition-colors"><Github size={20}/></a>
               <div className="w-[1px] h-4 bg-white/10"></div>
               <a href="https://www.linkedin.com/in/rubén-luna-gómez" target="_blank" className="text-gray-400 hover:text-white transition-colors uppercase text-[10px] font-bold tracking-widest text-white font-bold tracking-widest">LinkedIn</a>
            </div>
          </div>
        </section>

      </main>

      <footer className="py-20 text-center border-t border-white/5 bg-black/40 relative z-10">
        <p className="text-[10px] text-gray-800 uppercase tracking-[2em] font-black text-white font-bold tracking-widest">
          Rubén Luna Gómez — 2026
        </p>
      </footer>
    </div>
  );
}