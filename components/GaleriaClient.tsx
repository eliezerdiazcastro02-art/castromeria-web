"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GalleryPost } from "@/data/galleryPosts";

interface GaleriaClientProps {
  initialPosts: GalleryPost[];
  initialCategories: { id: string; name: string }[];
}

export default function GaleriaClient({
  initialPosts,
  initialCategories,
}: GaleriaClientProps) {
  const [posts, setPosts] = useState<GalleryPost[]>(initialPosts);
  const [activeModalPost, setActiveModalPost] = useState<GalleryPost | null>(null);
  const [showLightboxDetails, setShowLightboxDetails] = useState(false);

  // Category filter state
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [categories, setCategories] = useState<{ id: string; name: string }[]>(initialCategories);

  // Sort state
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement | null>(null);

  // Close sort dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
        setIsSortOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Refresh latest posts & categories on client navigation (no-store)
  useEffect(() => {
    fetch("/api/admin/posts", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.posts)) {
          setPosts(data.posts);
        }
      })
      .catch((err) => console.warn("Could not refresh posts", err));

    fetch("/api/admin/categories", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.categories)) {
          setCategories(data.categories);
        }
      })
      .catch((err) => console.warn("Could not refresh categories", err));
  }, []);

  // Merge categories from API and posts
  const categoryMap = new Map<string, string>();
  categories.forEach((c) => categoryMap.set(c.id, c.name));
  posts.forEach((p) => {
    if (p.category && !categoryMap.has(p.category)) {
      categoryMap.set(p.category, p.categoryLabel || p.category);
    }
  });

  const allCategoriesList = Array.from(categoryMap.entries()).map(([id, name]) => ({ id, name }));

  // Count items per category
  const countsByCategory: Record<string, number> = {};
  posts.forEach((p) => {
    const cat = p.category || "otros";
    countsByCategory[cat] = (countsByCategory[cat] || 0) + 1;
  });

  // Filter posts by selected category
  const filteredPosts =
    selectedCategory === "all" ? posts : posts.filter((p) => p.category === selectedCategory);

  const displayedPosts = sortOrder === "newest" ? filteredPosts : [...filteredPosts].reverse();

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-slate-900 selection:bg-red-500 selection:text-white">
      <Navbar autoHideOnScroll={true} />

      <main className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* ── 1. HEADER TITLE ── */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Galería
          </h1>
        </div>

        {/* ── 2. UNIFIED CONTROLS TOOLBAR (CATEGORÍAS A LA IZQUIERDA, ORDEN A LA DERECHA) ── */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
          {/* Pastillas de Categorías */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden -mx-4 px-4 sm:mx-0 sm:px-0">
            {/* "Todos" Pill */}
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center gap-2 border active:scale-95 ${
                selectedCategory === "all"
                  ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                  : "bg-white hover:bg-slate-50 text-slate-700 border-slate-200/90 shadow-2xs"
              }`}
            >
              <span>Todos</span>
              <span
                className={`text-[11px] font-medium transition-colors ${
                  selectedCategory === "all" ? "text-white/60" : "text-slate-400"
                }`}
              >
                {posts.length}
              </span>
            </button>

            {/* Categorías dinámicas (solo muestra las que tienen al menos 1 foto) */}
            {allCategoriesList
              .filter((cat) => (countsByCategory[cat.id] || 0) > 0 || selectedCategory === cat.id)
              .map((cat) => {
                const isSelected = selectedCategory === cat.id;
                const count = countsByCategory[cat.id] || 0;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center gap-2 border active:scale-95 ${
                      isSelected
                        ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                        : "bg-white hover:bg-slate-50 text-slate-700 border-slate-200/90 shadow-2xs"
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span
                      className={`text-[11px] font-medium transition-colors ${
                        isSelected ? "text-white/60" : "text-slate-400"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
          </div>

          {/* Selector de Orden (Alineado en la misma barra a la derecha) */}
          <div className="relative shrink-0 self-end sm:self-center" ref={sortRef}>
            <button
              onClick={() => setIsSortOpen(!isSortOpen)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-slate-200/90 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-2xs transition-all cursor-pointer select-none active:scale-95"
            >
              <span>{sortOrder === "newest" ? "Recientes" : "Antiguos"}</span>
              <span
                className={`text-[10px] text-slate-400 transition-transform duration-150 ${
                  isSortOpen ? "rotate-180" : ""
                }`}
              >
                ▾
              </span>
            </button>

            {/* Dropdown Card */}
            <AnimatePresence>
              {isSortOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 4, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.12 }}
                  className="absolute right-0 mt-1.5 w-36 rounded-2xl bg-white shadow-xl border border-slate-100 p-1 z-40"
                >
                  <button
                    onClick={() => {
                      setSortOrder("newest");
                      setIsSortOpen(false);
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium hover:bg-slate-50 text-slate-800 transition-colors cursor-pointer"
                  >
                    <span>Recientes</span>
                    {sortOrder === "newest" && <span className="font-bold text-slate-900">✓</span>}
                  </button>

                  <button
                    onClick={() => {
                      setSortOrder("oldest");
                      setIsSortOpen(false);
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium hover:bg-slate-50 text-slate-800 transition-colors cursor-pointer"
                  >
                    <span>Antiguos</span>
                    {sortOrder === "oldest" && <span className="font-bold text-slate-900">✓</span>}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* ── 4-COLUMN INSTAGRAM-STYLE PORTRAIT GRID O EMPTY STATE ── */}
        {displayedPosts.length === 0 ? (
          <div className="py-20 text-center bg-white rounded-3xl border border-slate-200/80 p-8 shadow-xs">
            <span className="text-3xl block mb-2">📸</span>
            <p className="text-sm font-semibold text-slate-700">
              {selectedCategory === "all"
                ? "No hay fotos en la galería todavía"
                : "No hay fotos en esta categoría todavía"}
            </p>
            {selectedCategory !== "all" && (
              <button
                onClick={() => setSelectedCategory("all")}
                className="mt-3 text-xs font-semibold text-red-600 hover:text-red-700 underline cursor-pointer"
              >
                Ver todas las fotos
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 md:gap-5">
            {displayedPosts.map((post, index) => {
              return (
                <div
                  key={post.id}
                  onClick={() => setActiveModalPost(post)}
                  style={{
                    contentVisibility: "auto",
                    containIntrinsicSize: "0 260px",
                  }}
                  className="group relative aspect-[3/4] rounded-2xl md:rounded-3xl overflow-hidden bg-slate-100 shadow-xs sm:shadow-[0_4px_20px_rgba(0,0,0,0.05)] sm:hover:shadow-[0_20px_40px_rgba(0,0,0,0.18)] border border-slate-200/80 cursor-pointer sm:hover:-translate-y-1.5 active:scale-[0.97] transition-all duration-200 ease-out will-change-transform select-none"
                >
                  {/* Clean Edge-to-edge Optimized Photo */}
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="w-full h-full object-cover sm:group-hover:scale-105 transition-transform duration-300 ease-out"
                    loading={index < 4 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : "auto"}
                    unoptimized={post.image.startsWith("blob:") || post.image.startsWith("data:")}
                  />

                  {/* Subtle Interactive Expand Cue (Glassmorphism) - Hidden on mobile for peak performance */}
                  <div className="hidden sm:flex absolute inset-0 items-center justify-center pointer-events-none">
                    <div className="w-12 h-12 rounded-full bg-black/45 backdrop-blur-md border border-white/30 text-white flex items-center justify-center shadow-xl opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 ease-out">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* ── MODAL LIGHTBOX — IMAGEN + DETALLES OPCIONALES ── */}
      <AnimatePresence>
        {activeModalPost && (() => {
          const currentIndex = displayedPosts.findIndex((p) => p.id === activeModalPost.id);
          const hasPrev = currentIndex > 0;
          const hasNext = currentIndex < displayedPosts.length - 1;
          const goToPrev = (e: React.MouseEvent) => {
            e.stopPropagation();
            if (hasPrev) {
              setActiveModalPost(displayedPosts[currentIndex - 1]);
              setShowLightboxDetails(false);
            }
          };
          const goToNext = (e: React.MouseEvent) => {
            e.stopPropagation();
            if (hasNext) {
              setActiveModalPost(displayedPosts[currentIndex + 1]);
              setShowLightboxDetails(false);
            }
          };

          const postDescription =
            activeModalPost.description && activeModalPost.description.trim() !== ""
              ? activeModalPost.description
              : "Fabricación a medida realizada en taller Castromeria.";

          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setActiveModalPost(null);
                setShowLightboxDetails(false);
              }}
              className="fixed inset-0 z-50 bg-black/92 sm:backdrop-blur-md p-4 sm:p-6 md:p-10 flex items-center justify-center select-none"
            >
              {/* Botón Cerrar (X) arriba a la derecha */}
              <button
                onClick={() => {
                  setActiveModalPost(null);
                  setShowLightboxDetails(false);
                }}
                className="absolute top-5 right-5 sm:top-7 sm:right-7 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-lg font-bold backdrop-blur-md transition-all cursor-pointer z-50 shadow-xl hover:scale-105 active:scale-95"
                aria-label="Cerrar"
              >
                ✕
              </button>

              {/* Flecha Anterior (Izquierda) */}
              {hasPrev && (
                <button
                  onClick={goToPrev}
                  className="absolute left-3 sm:left-6 md:left-8 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center backdrop-blur-md transition-all cursor-pointer z-50 shadow-xl hover:scale-110 active:scale-90"
                  aria-label="Anterior"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
              )}

              {/* Flecha Siguiente (Derecha) */}
              {hasNext && (
                <button
                  onClick={goToNext}
                  className="absolute right-3 sm:right-6 md:right-8 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center backdrop-blur-md transition-all cursor-pointer z-50 shadow-xl hover:scale-110 active:scale-90"
                  aria-label="Siguiente"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              )}

              {/* VERTICAL CARD: IMAGEN PURA ARRIBA + DETALLES ABAJO */}
              <motion.div
                key={activeModalPost.id}
                initial={{ scale: 0.94, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.94, opacity: 0 }}
                transition={{ type: "spring", bounce: 0.1, duration: 0.35 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl w-full flex flex-col items-center"
              >
                {/* IMAGEN PURA */}
                <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-black/40">
                  <Image
                    width={1440}
                    height={1440}
                    sizes="(min-width: 960px) 896px, 96vw"
                    loading="eager"
                    src={activeModalPost.image}
                    alt={activeModalPost.title}
                    decoding="async"
                    className={`w-auto h-auto max-w-full object-contain block mx-auto transition-all duration-300 ${
                      showLightboxDetails
                        ? "max-h-[55vh] sm:max-h-[60vh]"
                        : "max-h-[80vh] sm:max-h-[85vh]"
                    }`}
                  />

                  {/* Logo Castromeria abajo a la izquierda */}
                  <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/95 backdrop-blur-md p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.35)] border border-white/90 flex items-center justify-center pointer-events-none">
                    <Image width={48} height={48}
                      src="/logo_secundario.png"
                      alt="Castromeria Insignia"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>

                {/* "Ver detalles" Toggle — Below the image, centered */}
                <button
                  onClick={() => setShowLightboxDetails(!showLightboxDetails)}
                  className="mt-3 px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-xl text-white text-xs font-medium border border-white/20 shadow-lg transition-all active:scale-95 cursor-pointer flex items-center gap-2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-3.5 h-3.5 opacity-70"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span>{showLightboxDetails ? "Ocultar detalles" : "Ver detalles"}</span>
                  <span className="text-[10px] opacity-60">{showLightboxDetails ? "▴" : "▾"}</span>
                </button>

                {/* Details Panel — below button, frosted card */}
                <AnimatePresence>
                  {showLightboxDetails && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: "auto" }}
                      exit={{ opacity: 0, y: 10, height: 0 }}
                      transition={{ type: "spring", damping: 25, stiffness: 300 }}
                      className="w-full max-w-lg overflow-hidden mt-3"
                    >
                      <div className="bg-white/10 backdrop-blur-2xl rounded-2xl border border-white/15 px-5 py-4 text-white">
                        <h3 className="text-sm font-semibold tracking-tight mb-2.5">
                          {activeModalPost.title}
                        </h3>

                        <div className="flex flex-wrap gap-2">
                          {activeModalPost.categoryLabel && (
                            <span className="text-[11px] font-medium text-white/80 bg-white/10 px-2.5 py-1 rounded-full">
                              {activeModalPost.categoryLabel}
                            </span>
                          )}
                          {activeModalPost.material && activeModalPost.material.trim() !== "" && (
                            <span className="text-[11px] font-medium text-white/80 bg-white/10 px-2.5 py-1 rounded-full">
                              {activeModalPost.material}
                            </span>
                          )}
                        </div>

                        <p className="text-[11px] text-white/55 mt-2.5 leading-relaxed">
                          {postDescription}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
