"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";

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

export default function Testimonials() {
  const root = useRef<HTMLDivElement>(null);
  const visible = useInView(root);
  const reducedMotion = useReducedMotion();
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    if (!visible || reducedMotion) return;
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000); // 6 seconds per slide
    return () => clearInterval(timer);
  }, [visible, reducedMotion]);

  return (
<div ref={root} className="flex flex-col items-center text-center mb-32 max-w-4xl mx-auto h-[280px] relative">
  <AnimatePresence mode="wait" initial={false}>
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
        <Image width={56} height={56} alt="" className="w-14 h-14 rounded-2xl object-contain mix-blend-multiply bg-gray-50 p-2 shadow-sm" src={testimonials[currentTestimonial].image}/>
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
  );
}
