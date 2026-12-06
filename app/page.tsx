"use client";

import { useEffect, useRef, useState } from "react";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

import Navbar from "@/components/Navbar";

import Footer from "@/components/Footer";
import AppleShowcase from "@/components/AppleShowcase";

export default function Home() {



  const testimonials = [
    {
      quote: "Fabricamos engranajes a medida con precisión micrométrica. Las fallas en línea de producción bajaron a cero.",
      author: "Sector Médico",
      role: "Zona Franca Industrial",
      image: "/logos/Edwards.png"
    },
    {
      quote: "Con impresión 3D, validamos prototipos funcionales en días en lugar de semanas. Ahorramos meses de desarrollo.",
      author: "Sector Farmacéutico",
      role: "Laboratorio Nacional",
      image: "/logos/acromax.png"
    },
    {
      quote: "El acabado de anodizado superó nuestras expectativas. Las piezas resisten ambientes extremos y lucen impecables.",
      author: "Sector Automotriz",
      role: "Distribuidor Nacional",
      image: "/logos/sdm.svg"
    }
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000); // 6 seconds per slide
    return () => clearInterval(timer);
  }, [testimonials.length]);

  // Motor GPU Acelerado para la cinta de logos (Cero judder, 100% fluido)
  const marqueeRef = useRef<HTMLDivElement>(null);
  const pos = useRef(0);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const isHovered = useRef(false);

  useEffect(() => {
    const track = marqueeRef.current;
    if (!track) return;

    let groupWidth = (track.firstChild as HTMLElement)?.offsetWidth || 0;
    const onResize = () => { groupWidth = (track.firstChild as HTMLElement)?.offsetWidth || 0; };
    window.addEventListener('resize', onResize);

    // Handlers para drag sobre el transform (GPU)
    const onPointerDown = (e: PointerEvent) => {
      isDragging.current = true;
      startX.current = e.clientX;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging.current) return;
      const delta = e.clientX - startX.current;
      pos.current += delta;
      startX.current = e.clientX;
    };
    const onPointerUpOrLeave = () => {
      isDragging.current = false;
    };
    
    const onMouseEnter = () => { isHovered.current = true; };
    const onMouseLeave = () => { isHovered.current = false; isDragging.current = false; };

    // Add listeners to the parent element to capture events more reliably
    const container = track.parentElement;
    if (container) {
      container.addEventListener('pointerdown', onPointerDown);
      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUpOrLeave);
      container.addEventListener('mouseenter', onMouseEnter);
      container.addEventListener('mouseleave', onMouseLeave);
    }

    let animationFrameId: number;

    const loop = () => {
      if (!isDragging.current && !isHovered.current) {
        // Velocidad suave interpolada por GPU (1.5 px/frame = ~90px/s)
        // Ya no salta, porque se usan sub-píxeles
        const speed = window.innerWidth > 1024 ? 1.5 : 1; 
        pos.current -= speed;
      }

      if (groupWidth > 0) {
        // Lógica de loop infinito bidireccional
        if (pos.current <= -groupWidth) {
          pos.current += groupWidth;
        } else if (pos.current > 0) {
          pos.current -= groupWidth;
        }
      }

      // El secreto de la fluidez absoluta: transform3d en la tarjeta gráfica
      track.style.transform = `translate3d(${pos.current}px, 0, 0)`;
      animationFrameId = requestAnimationFrame(loop);
    };

    animationFrameId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', onResize);
      if (container) {
        container.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUpOrLeave);
        container.removeEventListener('mouseenter', onMouseEnter);
        container.removeEventListener('mouseleave', onMouseLeave);
      }
    };
  }, []);

  return (

    <div className="bg-gray-50 text-gray-900 font-sans antialiased overflow-x-clip">

<Navbar />

<section className="relative pt-24 pb-12 sm:pt-28 sm:pb-14 lg:pt-32 lg:pb-16 overflow-hidden bg-transparent min-h-[82vh] lg:min-h-[86vh] flex flex-col justify-center">

  {/* Fondo Premium - Adaptativo para Móvil y PC */}
    <div className="absolute inset-0 z-0 bg-[#FBFBFD]">

      <div className="absolute inset-0 overflow-hidden">
        {/* Contenedor de la Imagen: 
            En Móvil: Ocupa el 55% inferior, con un corte diagonal en la parte superior.
            En PC: Ocupa el 48% derecho, dejando despejado el lado izquierdo para el texto.
        */}
        <div 
          className="absolute bottom-0 right-0 w-full h-[55%] lg:h-full lg:inset-y-0 lg:w-[48%] xl:w-[46%] [clip-path:polygon(0_12%,100%_0,100%_100%,0_100%)] lg:[clip-path:polygon(16%_0,100%_0,100%_100%,0_100%)]"
        >
          <img src="/laser_cutter.jpg" alt="Laser Cutting" className="absolute inset-0 w-full h-full object-cover object-center" />
          {/* Overlay oscuro sutil para que la imagen no queme la pantalla */}
          <div className="absolute inset-0 bg-black/15"></div>

          {/* Líneas separadoras (Efecto de 3 paneles) - Solo visibles en PC */}
          <div 
            className="hidden lg:block absolute -top-10 -bottom-10 w-4 bg-[#FBFBFD]" 
            style={{ left: "33%", transform: "skewX(-10deg)" }}
          ></div>
          <div 
            className="hidden lg:block absolute -top-10 -bottom-10 w-4 bg-[#FBFBFD]" 
            style={{ left: "66%", transform: "skewX(-10deg)" }}
          ></div>
        </div>

        {/* Gradientes protectores para fusionar la imagen con el fondo blanco */}
        
        {/* Móvil: Gradiente vertical suave desde arriba para fusionar el borde diagonal */}
        <div className="block lg:hidden absolute bottom-0 left-0 w-full h-[55%] bg-gradient-to-b from-[#FBFBFD] via-[#FBFBFD]/40 to-transparent z-10 pointer-events-none"></div>

        {/* PC: Gradiente horizontal para garantizar que el texto tenga fondo 100% nítido */}
        <div className="hidden lg:block absolute inset-y-0 right-[44%] w-[22%] bg-gradient-to-r from-[#FBFBFD] via-[#FBFBFD]/90 to-transparent z-10 pointer-events-none"></div>
      </div>

    </div>

  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pb-6 lg:pb-0">

    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", bounce: 0, duration: 0.8, delay: 0.1, staggerChildren: 0.1 }} className="max-w-xl lg:max-w-[540px] xl:max-w-[580px]">

      <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", bounce: 0, duration: 0.8, delay: 0.2 }} className="text-3xl sm:text-4xl lg:text-5xl xl:text-[3.4rem] font-black tracking-tight text-slate-900 mb-4 sm:mb-5 leading-[1.1]">

        Ingeniería y fabricación{" "}
        <span className="block mt-1 sm:mt-1.5 bg-gradient-to-r from-red-600 via-rose-600 to-red-500 bg-clip-text text-transparent">
          que transforman tus ideas.
        </span>

      </motion.h1>

      <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", bounce: 0, duration: 0.8, delay: 0.3 }} className="text-sm sm:text-base lg:text-[17px] text-slate-600 mb-6 sm:mb-8 max-w-lg leading-relaxed font-normal">

        Fabricamos mobiliario industrial, estructuras y proyectos a medida en acero inoxidable y acero negro. Integramos ingeniería, diseño industrial, tecnología CNC, impresión 3D y acabados especializados.

      </motion.p>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", bounce: 0, duration: 0.8, delay: 0.4 }} className="flex flex-row items-center gap-3 sm:gap-4 flex-wrap">

        <motion.a whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} transition={{ type: "spring", bounce: 0, duration: 0.3 }} className="inline-flex items-center justify-center px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-white bg-red-600 hover:bg-red-700 transition-all shadow-[0_6px_20px_rgba(220,38,38,0.28)] hover:shadow-[0_8px_25px_rgba(220,38,38,0.38)] font-semibold text-sm sm:text-base cursor-pointer" href="https://wa.me/18099956395?text=Hola,%20me%20gustar%C3%ADa%20cotizar%20un%20proyecto." target="_blank" rel="noopener noreferrer">
          Cotizar Proyecto
        </motion.a>

        <motion.a whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} transition={{ type: "spring", bounce: 0, duration: 0.3 }} className="inline-flex items-center justify-center px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-slate-800 bg-white/90 backdrop-blur-md hover:bg-white transition-all shadow-sm hover:shadow-md font-semibold text-sm sm:text-base border border-slate-200/80 cursor-pointer" href="/servicios">
          Ver Servicios
        </motion.a>

      </motion.div>

    </motion.div>

  </div>

</section>

  <div className="mt-12 sm:mt-16 lg:mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    {/* Real Brand Logos - Infinite JS Marquee (GPU Accelerated + Swipeable) */}
    <div className="relative group w-full overflow-hidden opacity-80 cursor-grab active:cursor-grabbing select-none" style={{ touchAction: 'pan-y' }}>
      {/* Gradient masks for smooth fade in/out (Disabled on mobile so it doesn't block touch) */}
      <div className="absolute top-0 bottom-0 left-0 w-8 md:w-32 bg-gradient-to-r from-[#FBFBFD] to-transparent z-10 pointer-events-none hidden lg:block"></div>
      <div className="absolute top-0 bottom-0 right-0 w-8 md:w-32 bg-gradient-to-l from-[#FBFBFD] to-transparent z-10 pointer-events-none hidden lg:block"></div>

      <div 
        ref={marqueeRef}
        className="flex w-max py-4 items-center will-change-transform" 
      >
        {Array(4).fill(0).map((_, i) => (
          <div key={i} className="flex flex-shrink-0 items-center gap-8 sm:gap-12 md:gap-16 lg:gap-24 px-4 sm:px-6 md:px-8 lg:px-12 whitespace-nowrap pointer-events-none">
              {/* Edwards Lifesciences */}
              <img alt="Edwards Lifesciences" className="w-36 sm:w-44 md:w-52 lg:w-64 h-14 sm:h-16 md:h-20 lg:h-24 object-contain mix-blend-multiply transition-all duration-300 flex-shrink-0 grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-active:grayscale-0 group-active:opacity-100" src="/logos/Edwards.png"/>

              {/* Medtronic */}
              <img alt="Medtronic" className="w-36 sm:w-44 md:w-52 lg:w-64 h-14 sm:h-16 md:h-20 lg:h-24 object-contain mix-blend-multiply transition-all duration-300 flex-shrink-0 grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-active:grayscale-0 group-active:opacity-100" src="/logos/Medtronic.png"/>

              {/* B BRAUN */}
              <img alt="B Braun" className="w-36 sm:w-44 md:w-52 lg:w-64 h-14 sm:h-16 md:h-20 lg:h-24 object-contain mix-blend-multiply transition-all duration-300 flex-shrink-0 grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-active:grayscale-0 group-active:opacity-100" src="/logos/bbraun.svg"/>

              {/* MicroPort */}
              <img alt="MicroPort" className="w-36 sm:w-44 md:w-52 lg:w-64 h-14 sm:h-16 md:h-20 lg:h-24 object-contain mix-blend-multiply transition-all duration-300 flex-shrink-0 grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-active:grayscale-0 group-active:opacity-100" src="/logos/microport.png"/>

              {/* INTEC */}
              <img alt="INTEC" className="w-36 sm:w-44 md:w-52 lg:w-64 h-14 sm:h-16 md:h-20 lg:h-24 object-contain mix-blend-multiply transition-all duration-300 flex-shrink-0 grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-active:grayscale-0 group-active:opacity-100" src="/logos/intec.svg"/>

              {/* Santo Domingo Motors */}
              <img alt="Santo Domingo Motors" className="w-36 sm:w-44 md:w-52 lg:w-64 h-14 sm:h-16 md:h-20 lg:h-24 object-contain mix-blend-multiply transition-all duration-300 flex-shrink-0 grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-active:grayscale-0 group-active:opacity-100" src="/logos/sdm.svg"/>

              {/* POMA */}
              <img alt="POMA" className="w-36 sm:w-44 md:w-52 lg:w-64 h-14 sm:h-16 md:h-20 lg:h-24 object-contain mix-blend-multiply transition-all duration-300 flex-shrink-0 grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-active:grayscale-0 group-active:opacity-100" src="/logos/poma.png"/>

              {/* Mallen */}
              <img alt="Mallen" className="w-36 sm:w-44 md:w-52 lg:w-64 h-14 sm:h-16 md:h-20 lg:h-24 object-contain mix-blend-multiply transition-all duration-300 flex-shrink-0 grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-active:grayscale-0 group-active:opacity-100" src="/logos/MALLEN.png"/>

              {/* Acromax */}
              <img alt="Acromax" className="w-36 sm:w-44 md:w-52 lg:w-64 h-14 sm:h-16 md:h-20 lg:h-24 object-contain mix-blend-multiply transition-all duration-300 flex-shrink-0 grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-active:grayscale-0 group-active:opacity-100" src="/logos/acromax.png" />
              
              {/* Valiente Fernandez */}
              <img alt="Valiente Fernandez" className="w-36 sm:w-44 md:w-52 lg:w-64 h-14 sm:h-16 md:h-20 lg:h-24 object-contain mix-blend-multiply transition-all duration-300 flex-shrink-0 grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-active:grayscale-0 group-active:opacity-100" src="/logos/valiente.png"/>
              
              {/* Plasticos Duralon */}
              <img alt="Plasticos Duralon" className="w-36 sm:w-44 md:w-52 lg:w-64 h-14 sm:h-16 md:h-20 lg:h-24 object-contain mix-blend-multiply transition-all duration-300 flex-shrink-0 grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-active:grayscale-0 group-active:opacity-100" src="/logos/duralon.png"/>

              {/* Ingredientes */}
              <img alt="Ingredientes" className="w-36 sm:w-44 md:w-52 lg:w-64 h-14 sm:h-16 md:h-20 lg:h-24 object-contain mix-blend-multiply transition-all duration-300 flex-shrink-0 grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-active:grayscale-0 group-active:opacity-100" src="/logos/Ingrediente.png"/>
            </div>
          ))}
      </div>
    </div>

  </div>

<section className="py-24 bg-gray-50">

<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

<div className="inline-flex items-center rounded-full px-3.5 py-1 text-sm font-semibold text-gray-800 bg-white border border-gray-200 mb-6 shadow-sm">

        Lo que fabricamos

      </div>

<h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-16 max-w-3xl mx-auto">

        Fabricación real, <br/><span className="text-red-600">lista para producir.</span>

</h2>

<div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">

<div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100 text-left hover:shadow-md transition-shadow">

<div className="h-60 sm:h-72 bg-white rounded-2xl mb-6 overflow-hidden relative border border-gray-100">

<img alt="Fabricación de Maquinaria Industrial" className="w-full h-full object-cover" src="/maquinaria_fabricada_portada.jpg"/>

</div>

<div className="flex items-start gap-3.5">

<div className="w-10 h-10 shrink-0 rounded-full bg-red-50 flex items-center justify-center text-red-600 mt-0.5">

<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path><path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>

</div>

<div>
<h3 className="text-xl font-bold text-gray-900">Fabricación de Maquinaria</h3>
<p className="text-sm text-gray-500 mt-1.5 leading-relaxed">
Equipos especiales, dispositivos de precisión y maquinaria industrial fabricada a medida para tu línea de producción.
</p>
</div>

</div>

</div>

<div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100 text-left hover:shadow-md transition-shadow">

<div className="h-60 sm:h-72 bg-white rounded-2xl mb-6 overflow-hidden relative flex items-center justify-center p-3 border border-gray-100">

<img alt="Mobiliario y Equipos en Acero Inoxidable" className="w-full h-full object-contain" src="/mobiliario_inox_portada.jpg"/>

</div>

<div className="flex items-start gap-3.5">

<div className="w-10 h-10 shrink-0 rounded-full bg-slate-100 flex items-center justify-center text-slate-800 mt-0.5">

<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>

</div>

<div>
<h3 className="text-xl font-bold text-gray-900">Mobiliario y Equipos en Inox</h3>
<p className="text-sm text-gray-500 mt-1.5 leading-relaxed">
Autolockers, armarios, mesas y estructuras funcionales en acero inoxidable y metal diseñadas para durar.
</p>
</div>

</div>

</div>

</div>

<div className="mt-12 flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">

<span className="px-4 py-2 rounded-full bg-white border border-gray-200 text-sm font-medium text-gray-700 shadow-sm"><span className="text-emerald-600 mr-1.5 text-xs font-bold">✓</span> Fabricación a medida</span>

<span className="px-4 py-2 rounded-full bg-white border border-gray-200 text-sm font-medium text-gray-700 shadow-sm"><span className="text-emerald-600 mr-1.5 text-xs font-bold">✓</span> Acero Inoxidable 304 / 316</span>

<span className="px-4 py-2 rounded-full bg-white border border-gray-200 text-sm font-medium text-gray-700 shadow-sm"><span className="text-emerald-600 mr-1.5 text-xs font-bold">✓</span> Maquinaria Industrial</span>

<span className="px-4 py-2 rounded-full bg-white border border-gray-200 text-sm font-medium text-gray-700 shadow-sm"><span className="text-emerald-600 mr-1.5 text-xs font-bold">✓</span> Estructuras Metálicas</span>

<span className="px-4 py-2 rounded-full bg-white border border-gray-200 text-sm font-medium text-gray-700 shadow-sm"><span className="text-emerald-600 mr-1.5 text-xs font-bold">✓</span> Precisión CNC</span>

</div>

</div>

</section>

<section className="py-24 bg-[#0a0a0a] text-white my-12 mx-2 md:mx-4 lg:mx-6 rounded-[2.5rem] relative overflow-hidden">

<div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] opacity-50"></div>

<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

<div className="grid lg:grid-cols-2 gap-16 items-center mb-20">

<div>

<h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">

<span className="text-red-600">Manufactura precisa.</span><br/>

            Sin excusas.

          </h2>

<p className="text-gray-400 text-xl max-w-lg mb-8">

            Tecnología avanzada, equipo experto y resultados que hablan solos.

          </p>

</div>

<div className="relative h-96 lg:h-[500px] w-full rounded-2xl overflow-hidden bg-black/50 border border-white/10 shadow-2xl">

<img alt="Castromeria Soluciones" className="w-full h-full object-cover opacity-90" src="/solucion_manufactura.jpg"/>

</div>

</div>

<div className="grid md:grid-cols-3 gap-12 border-t border-white/10 pt-16">

<div>

<div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-yellow-400 mb-6 border border-white/10 shadow-sm">

<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>

</div>

<h3 className="text-xl font-bold mb-4">Mecanizado CNC</h3>

<p className="text-gray-400 text-base leading-relaxed">

            Piezas, ejes, engranajes y moldes fabricados con precisión micrométrica.

          </p>

</div>

<div>

<div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-yellow-400 mb-6 border border-white/10 shadow-sm">

<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>

</div>

<h3 className="text-xl font-bold mb-4">Proyectos y Fabricaciones en Acero Inoxidable</h3>

<p className="text-gray-400 text-base leading-relaxed">

            Confección de piezas, muebles y estructuras metálicas, tanto en acero inoxidable como en otros tipos de acero.

          </p>

</div>

<div>

<div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-yellow-400 mb-6 border border-white/10 shadow-sm">

<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>

</div>

<h3 className="text-xl font-bold mb-4">Acabados Especializados</h3>

<p className="text-gray-400 text-base leading-relaxed">

            Anodizado y teflonado para piezas que resisten más y lucen mejor.

          </p>

</div>

</div>

<div className="mt-16 text-center">

<a className="inline-flex items-center justify-center px-8 py-3.5 border border-transparent text-sm font-semibold rounded-full text-white bg-red-600 hover:bg-red-700 transition-colors shadow-lg" href="/servicios">
            Explorar Servicios
          </a>

</div>

</div>

</section>

  {/* New "Proyectos a Medida" Section */}

  <section className="py-24 bg-white relative">

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

      <div className="flex flex-col items-center justify-center relative z-10 pb-32 lg:pb-56 w-full">

        {/* Center Column */}

        <div className="pt-10 w-full">
          <div className="flex flex-col items-center text-center mx-auto max-w-2xl mb-24 lg:mb-24">
            <div className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold text-gray-500 bg-white border border-gray-200 mb-6 shadow-sm">
              Precisión
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">Cada pieza, perfecta.</h2>
            <p className="text-gray-600 text-lg max-w-lg leading-relaxed">
              Procesos modernos, resultados confiables. Así de simple.
            </p>
          </div>

          <div className="flex flex-row justify-start items-start gap-4 mb-8 relative flex-nowrap w-full h-[250px]">

            {/* UNIFIED CONTINUOUS RED LINE - MOBILE (Mimics PC layout) */}
            <div className="absolute left-7 top-7 w-[300px] h-[300px] pointer-events-none z-0 block lg:hidden">
              <svg width="100%" height="100%" style={{ overflow: 'visible' }}>
                <motion.path
                  d="M 0 0 L 0 180 Q 0 200 20 200 L 800 200"
                  fill="none" stroke="#ef4444" strokeWidth={4} strokeLinecap="round"
                  initial={{ pathLength: 0.15, pathOffset: 0, opacity: 0 }}
                  animate={{ pathOffset: [0, 1], opacity: [0, 1, 1, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear", times: [0, 0.1, 0.9, 1] }}
                  style={{ filter: "drop-shadow(0px 0px 8px rgba(239,68,68,0.9))" }}
                />
              </svg>
            </div>

            {/* UNIFIED CONTINUOUS RED LINE - DESKTOP ONLY */}
            <div className="absolute left-7 top-7 w-[2500px] h-[300px] pointer-events-none z-0 hidden lg:block">
              <svg width="100%" height="100%" style={{ overflow: 'visible' }}>
                {/* Trazo 100% transparente sin líneas estáticas fijas */}
                {/* Cometa láser animado: se va en línea recta hacia la derecha y se desvanece suavemente sin puntos finales */}
                <motion.path
                  d="M 0 0 L 0 180 Q 0 200 20 200 L 2500 200"
                  fill="none" stroke="#ef4444" strokeWidth={4} strokeLinecap="round"
                  initial={{ pathLength: 0.12, pathOffset: 0, opacity: 0 }}
                  animate={{ pathOffset: [0, 1], opacity: [0, 1, 1, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "linear", times: [0, 0.08, 0.92, 1] }}
                  style={{ filter: "drop-shadow(0px 0px 8px rgba(239,68,68,0.95))" }}
                />
              </svg>
            </div>

            {/* White Logo Circle (Rendered ON TOP of SVG and Aura) */}
            <div className="w-14 h-14 rounded-full bg-white shadow-md flex items-center justify-center border border-gray-100 relative z-20">
              {/* Static Red Ring around the logo */}
              <div className="absolute inset-[-4px] rounded-full border-[3px] border-red-500 z-0" />
              <img src="/logo.jpg" alt="Castromeria Logo" className="w-8 h-8 object-contain relative z-10" />
            </div>

            {/* Logos positioned exactly on the horizontal line (Same layout PC and Mobile) */}
            <div className="absolute top-[188px] pt-[16px] pb-[16px] left-[-150px] pointer-events-auto z-20 w-[1500px] overflow-hidden">
              <style>{`
                @keyframes marqueeRightMobile {
                  from { transform: translateX(calc(-100% - 1.5rem)); } /* gap-6 = 1.5rem */
                  to { transform: translateX(0%); }
                }
                @keyframes marqueeRightDesktop {
                  from { transform: translateX(calc(-100% - 2rem)); } /* gap-8 = 2rem */
                  to { transform: translateX(0%); }
                }
                .flawless-marquee {
                  animation: marqueeRightMobile 15s linear infinite;
                }
                @media (min-width: 768px) {
                  .flawless-marquee {
                    animation: marqueeRightDesktop 15s linear infinite;
                  }
                }
              `}</style>
              <div className="flex gap-6 md:gap-8 w-max">
                {[0, 1, 2, 3, 4, 5, 6].map((group) => (
                  <div key={group} className="flex gap-6 md:gap-8 shrink-0 flawless-marquee" aria-hidden={group !== 0 ? "true" : undefined}>
                    {[
                      "/parts/part_1.jpg", "/parts/part_2.jpg", "/parts/part_3.jpg", "/parts/part_4.jpg",
                      "/parts/part_5.jpg", "/parts/part_6.jpg", "/parts/part_7.jpg", "/parts/part_8.jpg",
                      "/parts/part_9.jpg", "/parts/part_10.jpg", "/parts/part_11.jpg", "/parts/part_12.jpg"
                    ].map((imgUrl, n) => (
                      <div key={`${group}-${n}`} className="w-12 h-12 flex-shrink-0 bg-white rounded-full flex items-center justify-center border border-gray-200 shadow-sm relative z-20 overflow-hidden">
                        <img src={imgUrl} alt={`Model ${n}`} className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div> {/* Closes flex-col lg:flex-row */}
        </div> {/* Closes pt-10 w-full */}
      </div> {/* Closes flex-col justify-center pb-32 */}
    </div> {/* Closes max-w-7xl */}

  </section>

<section className="py-24 bg-white relative overflow-x-clip">

<div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

<div className="flex flex-col items-center text-center mb-32 max-w-4xl mx-auto h-[280px] relative">
  <AnimatePresence mode="wait">
    <motion.div
      key={currentTestimonial}
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0 flex flex-col items-center justify-center w-full px-4"
    >
      <blockquote className="text-2xl md:text-3xl font-semibold text-gray-900 leading-snug mb-8">
        &quot;{testimonials[currentTestimonial].quote}&quot;
      </blockquote>
      <div className="flex items-center justify-center gap-4 text-left">
        <img alt={testimonials[currentTestimonial].author} className="w-14 h-14 rounded-2xl object-contain mix-blend-multiply bg-gray-50 p-2 shadow-sm" src={testimonials[currentTestimonial].image}/>
        <div>
          <div className="font-bold text-gray-900">{testimonials[currentTestimonial].author}</div>
          <div className="text-gray-500 text-sm">{testimonials[currentTestimonial].role}</div>
        </div>
      </div>
    </motion.div>
  </AnimatePresence>
  
  <div className="absolute -bottom-10 flex justify-center gap-3">
    {testimonials.map((_, index) => (
      <button
        key={index}
        onClick={() => setCurrentTestimonial(index)}
        className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
          currentTestimonial === index ? "bg-red-600 w-8" : "bg-gray-300 hover:bg-gray-400"
        }`}
        aria-label={`Ver testimonio ${index + 1}`}
      />
    ))}
  </div>
</div>
      </div>
    </section>

    {/* Apple-style Showcase Catalog */}
    <AppleShowcase />

    {/* Red CTA Block */}
    <section className="pb-24 pt-4 bg-white relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ type: "spring", bounce: 0, duration: 0.8 }} className="relative bg-red-600 rounded-[3rem] p-12 md:p-20 text-center text-white shadow-2xl mt-16 overflow-hidden">

<div className="absolute inset-0 opacity-10 rounded-[3rem] overflow-hidden" style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "20px 20px" }}></div>

<div className="relative z-20">

<h2 className="text-4xl md:text-5xl font-bold mb-6">Tu próximo proyecto empieza aquí.</h2>

<p className="text-red-100 text-lg mb-10 max-w-2xl mx-auto">Cuéntanos qué necesitas. Nosotros lo hacemos realidad.</p>

<motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} transition={{ type: "spring", bounce: 0, duration: 0.4 }} className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-full text-red-700 bg-white hover:bg-gray-50 transition-colors shadow-lg" href="https://wa.me/18099956395?text=Hola,%20me%20gustar%C3%ADa%20hablar%20con%20un%20ingeniero%20sobre%20un%20proyecto." target="_blank" rel="noopener noreferrer">
            Hablar con un Ingeniero
          </motion.a>

</div>

</motion.div>

</div>

</section>

<Footer />

    </div>

  );

}
