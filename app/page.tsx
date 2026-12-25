import Link from "next/link";
import Image from "next/image";
import laserCutter from "./laser-cutter.webp";
import * as motion from "framer-motion/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ClientLogos from "@/components/ClientLogos";
import Testimonials from "@/components/Testimonials";
import AppleShowcase from "@/components/AppleShowcase";
import { BusinessSchema } from "@/components/StructuredData";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "/",
  "Taller industrial y mecanizado CNC en Santo Domingo",
  "Diseño industrial, fabricación de piezas, corte láser, soldadura e impresión 3D en Santo Domingo, República Dominicana. Cotiza tu proyecto con Castromeria.",
);

export default function Home() {
  return (

    <div className="bg-gray-50 text-gray-900 font-sans antialiased overflow-x-clip">

<BusinessSchema />
<Navbar />
<main>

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
          <Image fill preload unoptimized src={laserCutter} alt="Corte láser de una pieza metálica" className="absolute inset-0 w-full h-full object-cover object-center" />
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
        <div className="block lg:hidden absolute bottom-0 left-0 w-full h-[55%] bg-gradient-to-b from-[#FBFBFD] via-[#FBFBFD]/75 via-35% to-transparent to-80% z-10 pointer-events-none"></div>

        {/* PC: Gradiente horizontal para garantizar que el texto tenga fondo 100% nítido */}
        <div className="hidden lg:block absolute inset-y-0 right-[44%] w-[22%] bg-gradient-to-r from-[#FBFBFD] via-[#FBFBFD]/90 to-transparent z-10 pointer-events-none"></div>
      </div>

    </div>

  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pb-6 lg:pb-0">

    <div className="max-w-xl lg:max-w-[540px] xl:max-w-[580px]">

      <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[3.4rem] font-black tracking-tight text-slate-900 mb-4 sm:mb-5 leading-[1.1]">

        Ingeniería y fabricación{" "}
        <span className="block mt-1 sm:mt-1.5 bg-gradient-to-r from-red-600 via-rose-600 to-red-500 bg-clip-text text-transparent">
          que transforman tus ideas.
        </span>

      </h1>

      <p className="text-sm sm:text-base lg:text-[17px] text-slate-600 mb-6 sm:mb-8 max-w-lg leading-relaxed font-normal">

        En Santo Domingo fabricamos piezas, mobiliario y estructuras de acero inoxidable y acero negro a medida. Integramos diseño industrial, mecanizado CNC, impresión 3D y acabados especializados.

      </p>

      <div className="flex flex-row items-center gap-3 sm:gap-4 flex-wrap">

        <motion.a whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} transition={{ type: "spring", bounce: 0, duration: 0.3 }} className="inline-flex items-center justify-center px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-white bg-red-600 hover:bg-red-700 transition-all shadow-[0_6px_20px_rgba(220,38,38,0.28)] hover:shadow-[0_8px_25px_rgba(220,38,38,0.38)] font-semibold text-sm sm:text-base cursor-pointer" href="https://wa.me/18099956395?text=Hola,%20me%20gustar%C3%ADa%20cotizar%20un%20proyecto." target="_blank" rel="noopener noreferrer">
          Cotizar Proyecto
        </motion.a>

        <Link className="inline-flex items-center justify-center px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-slate-800 bg-white/90 backdrop-blur-md hover:bg-white transition-all shadow-sm hover:shadow-md font-semibold text-sm sm:text-base border border-slate-200/80 cursor-pointer motion-safe:hover:scale-[1.04] motion-safe:active:scale-95" href="/servicios">
          Ver Servicios
        </Link>

      </div>

    </div>

  </div>

</section>

    <ClientLogos />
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

<Image fill sizes="(min-width: 1024px) 430px, (min-width: 768px) 45vw, 88vw" alt="Fabricación de maquinaria industrial" className="w-full h-full object-cover" src="/maquinaria_fabricada_portada.jpg"/>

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

<div className="h-60 sm:h-72 bg-white rounded-2xl mb-6 overflow-hidden relative border border-gray-100">

<Image fill sizes="(min-width: 1024px) 430px, (min-width: 768px) 45vw, 88vw" alt="Armario de acero inoxidable con casilleros individuales" className="w-full h-full object-contain" src="/mobiliario_inox_portada.jpg"/>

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

<Image fill sizes="(min-width: 1024px) 540px, 92vw" alt="Soluciones de manufactura industrial" className="w-full h-full object-cover opacity-90" src="/solucion_manufactura.jpg"/>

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

<Link prefetch={false} className="inline-flex items-center justify-center px-8 py-3.5 border border-transparent text-sm font-semibold rounded-full text-white bg-red-600 hover:bg-red-700 transition-colors shadow-lg" href="/servicios">
            Explorar Servicios
          </Link>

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
              <Image width={32} height={32} src="/logo.jpg" alt="Castromeria Logo" className="w-8 h-8 object-contain relative z-10" />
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
                {[0, 1, 2, 3].map((group) => (
                  <div key={group} className="flex gap-6 md:gap-8 shrink-0 flawless-marquee" aria-hidden={group !== 0 ? "true" : undefined}>
                    {[
                      "/parts/part_1.jpg", "/parts/part_2.jpg", "/parts/part_3.jpg", "/parts/part_4.jpg",
                      "/parts/part_5.jpg", "/parts/part_6.jpg", "/parts/part_7.jpg", "/parts/part_8.jpg",
                      "/parts/part_9.jpg", "/parts/part_10.jpg", "/parts/part_11.jpg", "/parts/part_12.jpg"
                    ].map((imgUrl, n) => (
                      <div key={`${group}-${n}`} className="w-12 h-12 flex-shrink-0 bg-white rounded-full flex items-center justify-center border border-gray-200 shadow-sm relative z-20 overflow-hidden">
                        <Image width={48} height={48} src={imgUrl} alt="" className="w-full h-full object-cover" />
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

    <Testimonials />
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

</main>
<Footer />

    </div>

  );

}
