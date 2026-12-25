"use client";

import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { useState } from "react";
import type { IndustrialService } from "@/data/services";

export default function ServiceDetail({ service }: { service: IndustrialService }) {
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);

  const appleSpring = { type: "spring", bounce: 0, duration: 0.8 } as const;

  return (
    <div className="min-h-screen bg-[#FBFBFD] text-[#1D1D1F] font-sans selection:bg-red-500 selection:text-white">
      <Navbar />
      <main>

      {/* Hero with Parallax Image */}
      <section className="relative pt-48 pb-32 px-6 flex flex-col items-center justify-center overflow-hidden min-h-[70vh]">


        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={appleSpring}
          className="text-center max-w-4xl mx-auto z-10"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.05]">
            {service.title}
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto leading-relaxed font-medium">
            {service.heroDesc}
          </p>
        </motion.div>
      </section>

      {/* Showcase Panels - Mattered Style */}
      <section className="py-20 px-0 md:px-0">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={appleSpring}
          className="text-3xl md:text-4xl font-bold tracking-tight mb-12 text-center px-6"
        >
          Lo que podemos hacer
        </motion.h2>

        <motion.div layout className="space-y-2">
          {service.details.map((detail, idx) => {
            // Alternate gradient directions for visual variety
            const overlays = [
              "bg-gradient-to-r from-black/70 via-black/40 to-transparent",
              "bg-gradient-to-l from-black/70 via-black/40 to-transparent",
              "bg-gradient-to-t from-black/60 via-black/30 to-black/10",
              "bg-gradient-to-r from-black/75 via-black/50 to-transparent",
              "bg-gradient-to-l from-black/60 via-black/30 to-transparent",
              "bg-gradient-to-t from-black/70 via-black/40 to-transparent",
            ];
            const overlay = overlays[idx % overlays.length];

            // Varying heights: first panel is tallest, then alternate between medium and compact
            const heights = idx === 0
              ? "h-[260px] md:h-[380px]"
              : idx % 3 === 0
                ? "h-[180px] md:h-[280px]"
                : "h-[140px] md:h-[220px]";

            // Varying text sizes to match panel heights
            const textSize = idx === 0
              ? "text-4xl md:text-6xl lg:text-7xl"
              : idx % 3 === 0
                ? "text-3xl md:text-5xl lg:text-6xl"
                : "text-2xl md:text-4xl lg:text-5xl";

            const isExpanded = expandedIdx === idx;

            return (
              <motion.article
                layout
                key={idx}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                  layout: { type: "spring", bounce: 0, duration: 0.6 },
                  opacity: { duration: 0.5, delay: idx * 0.05 }
                }}
                className={`relative w-full overflow-hidden group cursor-pointer ${isExpanded ? 'min-h-[420px] md:h-[500px] h-auto' : heights}`}
              >
                {/* Background Image with hover zoom */}
                <Image fill sizes="100vw"
                  src={detail.img}
                  alt={detail.name}
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out ${isExpanded ? 'scale-105' : 'group-hover:scale-105'}`}
                  style={{ objectPosition: `center ${20 + (idx * 12) % 80}%` }}
                />

                {/* Gradient overlay - darkens significantly when expanded for readability */}
                <div className={`absolute inset-0 transition-all duration-500 ${isExpanded ? 'bg-black/80 md:bg-black/70 backdrop-blur-[2px]' : overlay}`}></div>

                {/* Content Container */}
                <div className={`absolute inset-0 flex flex-col justify-end p-6 md:p-14 ${isExpanded ? 'pb-10' : ''}`}>
                  <motion.div layout className="relative z-10 w-full max-w-5xl pr-10 md:pr-16">
                    <motion.h3 layout className={`${textSize} font-black tracking-tight md:tracking-[-0.04em] uppercase text-white drop-shadow-lg leading-[1.05] md:leading-[0.95] break-words`}
                      style={{ fontStretch: "condensed" }}
                    >
                      {detail.name}
                    </motion.h3>

                    <motion.div
                      id={`detalle-${idx}`}
                      initial={false}
                      animate={{ opacity: isExpanded ? 1 : 0, height: isExpanded ? "auto" : 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      aria-hidden={!isExpanded}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 md:pt-6 text-gray-200 text-base md:text-2xl font-medium leading-relaxed max-w-3xl">
                        {detail.desc}
                      </p>
                    </motion.div>
                  </motion.div>
                </div>

                <button
                  type="button"
                  className="absolute inset-0 z-20 cursor-pointer focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-white"
                  aria-expanded={isExpanded}
                  aria-label={detail.name}
                  aria-controls={`detalle-${idx}`}
                  onClick={() => setExpandedIdx(isExpanded ? null : idx)}
                />

                {/* Subtle arrow on hover (Always visible on mobile to indicate tap) */}
                <div className={`absolute top-1/2 -translate-y-1/2 right-4 md:right-14 transition-all duration-500 z-10 ${isExpanded ? 'rotate-90 opacity-100' : 'opacity-100 md:opacity-0 translate-x-0 md:translate-x-4 group-hover:opacity-100 group-hover:translate-x-0'}`}>
                  <span className={`w-8 h-8 md:w-12 md:h-12 rounded-full backdrop-blur-sm border flex items-center justify-center text-white shadow-lg transition-colors duration-300 ${isExpanded ? 'bg-white text-black border-white' : 'bg-white/20 border-white/30'}`}>
                    <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </span>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={appleSpring}
          className="max-w-4xl mx-auto bg-black text-white rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-red-600/20 to-transparent opacity-50 blur-3xl" />

          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">¿Necesitas {service.title.toLowerCase()}?</h2>
            <p className="text-xl text-gray-400 mb-10 max-w-xl mx-auto">
              Cuéntanos tu proyecto. Te damos la mejor solución.
            </p>
            <a href="https://wa.me/18099956395" target="_blank" rel="noopener noreferrer" className="inline-block bg-white text-black px-8 py-4 rounded-full font-bold text-lg tracking-wide hover:bg-gray-100 transition-colors shadow-xl hover:scale-105 active:scale-95 duration-300">
              Cotizar Ahora
            </a>
          </div>
        </motion.div>
      </section>

      </main>
      <Footer />
    </div>
  );
}
