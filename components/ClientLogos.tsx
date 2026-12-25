"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const logos = [
  ["Edwards Lifesciences", "/logos/Edwards.png"],
  ["Medtronic", "/logos/Medtronic.png"],
  ["B Braun", "/logos/bbraun.svg"],
  ["MicroPort", "/logos/microport.png"],
  ["INTEC", "/logos/intec.svg"],
  ["Santo Domingo Motors", "/logos/sdm.svg"],
  ["POMA", "/logos/poma.png"],
  ["Mallen", "/logos/MALLEN.png"],
  ["Acromax", "/logos/acromax.png"],
  ["Valiente Fernandez", "/logos/valiente.png"],
  ["Plasticos Duralon", "/logos/duralon.png"],
  ["Ingredientes", "/logos/Ingrediente.png"],
];

export default function ClientLogos() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = marqueeRef.current!;
    const viewport = track.parentElement!;
    const group = track.firstElementChild!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let width = group.getBoundingClientRect().width;
    let offset = 0;
    let frame = 0;
    let last = 0;
    let visible = false;
    let hovered = false;
    let pointer: number | null = null;
    let start = 0;

    function shift(delta: number) {
      if (!width) return;
      offset = (offset + delta) % width;
      if (offset > 0) offset -= width;
      track.style.transform = "translate3d(" + offset + "px, 0, 0)";
    }
    function tick(now: number) {
      if (last) shift(-Math.min(now - last, 50) * (window.innerWidth > 1024 ? .09 : .06));
      last = now;
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible && !hovered && pointer === null && !reduced.matches) {
        frame = requestAnimationFrame(tick);
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const resize = new ResizeObserver(() => {
      width = group.getBoundingClientRect().width;
      shift(0);
    });
    observer.observe(viewport);
    resize.observe(group);
    reduced.addEventListener("change", sync);

    function down(e: PointerEvent) {
      if (!e.isPrimary || e.button !== 0) return;
      pointer = e.pointerId;
      start = e.clientX;
      viewport.setPointerCapture(e.pointerId);
      sync();
    }
    function drag(e: PointerEvent) {
      if (e.pointerId !== pointer) return;
      shift(e.clientX - start);
      start = e.clientX;
    }
    function release() { pointer = null; sync(); }
    function enter(e: PointerEvent) { hovered = e.pointerType === "mouse"; sync(); }
    function leave() { hovered = false; sync(); }

    const controller = new AbortController();
    const { signal } = controller;
    viewport.addEventListener("pointerdown", down, { signal });
    viewport.addEventListener("pointermove", drag, { signal });
    viewport.addEventListener("lostpointercapture", release, { signal });
    viewport.addEventListener("pointerenter", enter, { signal });
    viewport.addEventListener("pointerleave", leave, { signal });
    return () => {
      controller.abort();
      reduced.removeEventListener("change", sync);
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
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
        {[0, 1].map(group => (
          <div key={group} aria-hidden={group === 1} className="flex shrink-0 items-center gap-8 sm:gap-12 md:gap-16 lg:gap-24 px-4 sm:px-6 md:px-8 lg:px-12 pointer-events-none">
            {logos.map(([name, src]) => (
              <Image key={src} alt={name} src={src} width={256} height={96}
                sizes="(min-width: 1024px) 256px, (min-width: 768px) 208px, (min-width: 640px) 176px, 144px"
                className="w-36 sm:w-44 md:w-52 lg:w-64 h-14 sm:h-16 md:h-20 lg:h-24 object-contain mix-blend-multiply transition-all duration-300 shrink-0 grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-active:grayscale-0 group-active:opacity-100" />
            ))}
          </div>
        ))}
      </div>
    </div>

  </div>
  );
}
