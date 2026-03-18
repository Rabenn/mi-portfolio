"use client"
import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Code2, Database, Monitor, Gamepad2 } from 'lucide-react';

const proyectos = [
  {
    title: "Gestor de Inventario ERP",
    desc: "Sistema completo con Java y MySQL para control de stock en tiempo real.",
    tech: ["Java", "JDBC", "MySQL"],
    icon: <Database className="text-blue-400" />,
    img: "https://images.unsplash.com/photo-1551288049-bbbda540d3b9?q=80&w=500"
  },
  {
    title: "Simulador 3D Interactivo",
    desc: "Entorno desarrollado en Unity con físicas avanzadas y scripts en C#.",
    tech: ["Unity", "C#", "3D"],
    icon: <Gamepad2 className="text-purple-400" />,
    img: "https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?q=80&w=500"
  },
  {
    title: "App de Gestión Académica",
    desc: "Interfaz moderna para la organización de tareas y horarios de estudiantes.",
    tech: ["Next.js", "TypeScript", "Tailwind"],
    icon: <Monitor className="text-emerald-400" />,
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=500"
  },
  {
    title: "Analizador de Código C",
    desc: "Herramienta de consola para optimización de algoritmos y gestión de memoria.",
    tech: ["C", "GDB", "Linux"],
    icon: <Code2 className="text-orange-400" />,
    img: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=500"
  }
];

export default function ProyectosScroll() {
  // Duplicamos el array para que el scroll sea infinito y fluido
  const duplicatedProyectos = [...proyectos, ...proyectos];

  return (
    <section id="proyectos" className="py-20 overflow-hidden bg-white/[0.01]">
      <h2 className="text-center text-[10px] uppercase tracking-[0.5em] text-indigo-500 font-black mb-16 italic">
        Proyectos en Movimiento
      </h2>

      <div className="relative flex">
        <motion.div
          className="flex gap-8 px-4"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            ease: "linear",
            duration: 25,
            repeat: Infinity,
          }}
        >
          {duplicatedProyectos.map((p, i) => (
            <div 
              key={i} 
              className="w-[350px] shrink-0 group relative bg-white/5 border border-white/10 rounded-[2rem] overflow-hidden hover:border-indigo-500/40 transition-all duration-500"
            >
              <div className="h-40 overflow-hidden">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-indigo-500/10 rounded-lg">{p.icon}</div>
                  <ExternalLink size={16} className="text-gray-600 group-hover:text-indigo-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{p.title}</h3>
                <p className="text-xs text-gray-500 mb-6 leading-relaxed">{p.desc}</p>
                <div className="flex gap-2 flex-wrap">
                  {p.tech.map((t, idx) => (
                    <span key={idx} className="text-[9px] font-bold text-indigo-400 bg-indigo-500/5 px-2 py-1 rounded-md border border-indigo-500/10 uppercase tracking-widest">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}