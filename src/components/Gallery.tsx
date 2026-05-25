import React, { useState } from "react";
import { ChevronLeft, ChevronRight, X, Compass, Grid, Sparkles } from "lucide-react";
import { galleryItems } from "../data";
import { GalleryItem } from "../types";

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<"All" | "Sea" | "Air" | "Land">("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = galleryItems.filter((item) => {
    if (activeCategory === "All") return true;
    return item.category === activeCategory;
  });

  const handleOpenLightbox = (item: GalleryItem) => {
    const origIndex = galleryItems.findIndex((x) => x.id === item.id);
    if (origIndex !== -1) {
      setLightboxIndex(origIndex);
    }
  };

  const handlePrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + galleryItems.length) % galleryItems.length));
    }
  };

  const handleNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % galleryItems.length));
    }
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
  };

  return (
    <section id="gallery" className="py-24 max-w-7xl mx-auto px-6 md:px-12 relative">
      {/* Decorative center coordinates watermark */}
      <div className="absolute right-6 md:right-12 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent pointer-events-none" />

      {/* Header Panel */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="flex flex-col gap-2 md:pl-8">
          <div className="flex items-center gap-2 text-gold-400 font-mono text-[9px] uppercase tracking-[0.35em]">
            <Grid className="w-4 h-4 text-gold-400" />
            <span>Luxury Lens Grid</span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-white font-light tracking-tight">
            Visual Chronicles
          </h2>
        </div>

        {/* Categorization controls */}
        <div className="flex flex-wrap items-center gap-2 bg-[#0F0F0F] border border-white/10 p-1 px-1.5 rounded-none md:mr-8">
          {(["All", "Sea", "Air", "Land"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`py-1.5 px-5 rounded-none text-[10px] font-mono tracking-widest uppercase transition-all duration-300 cursor-pointer ${
                activeCategory === cat
                  ? "bg-gold-500 text-black font-bold shadow"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Canvas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:pl-8">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            onClick={() => handleOpenLightbox(item)}
            className="group relative overflow-hidden rounded-none aspect-square border border-white/10 cursor-pointer bg-[#0F0F0F]"
          >
            {/* Elegant overlay screen */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-65 group-hover:opacity-85 transition-opacity duration-500 z-10 w-full h-full" />
            
            <img
              src={item.url}
              alt={item.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
            />

            {/* Micro details displaying on hover */}
            <div className="absolute bottom-6 left-6 right-6 z-20 translate-y-2 group-hover:translate-y-0 transition-all duration-500 opacity-90">
              <span className="font-mono text-[9px] text-gold-400 tracking-widest uppercase block mb-1">
                {item.location} • {item.category}
              </span>
              <h3 className="font-serif text-xl text-white font-light leading-snug">
                {item.title}
              </h3>
              <span className="font-mono text-[8px] text-gray-500 uppercase tracking-widest mt-2 block opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                CLICK FOR HIGH RESOLUTION LIGHTBOX
              </span>
            </div>

            {/* Corner glowing point */}
            <div className="absolute top-4 right-4 z-20 w-1.5 h-1.5 rounded-none bg-gold-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
        ))}
      </div>

      {/* LIGHTBOX IMPLEMENTATION */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 bg-black/98 backdrop-blur-lg z-50 flex flex-col justify-between p-6 animate-fade-in select-none">
          {/* Header row */}
          <div className="flex items-center justify-between py-2 border-b border-white/5">
            <div className="flex items-center gap-3">
              <Compass className="w-5 h-5 text-gold-400 animate-spin-slow" />
              <div className="flex flex-col">
                <span className="font-serif text-sm text-white tracking-widest uppercase">
                  AURA PORTFOLIO
                </span>
                <span className="font-mono text-[9px] text-gold-400">
                  {lightboxIndex + 1} OF {galleryItems.length} CHRONICLES
                </span>
              </div>
            </div>

            <button
              onClick={handleCloseLightbox}
              className="p-2 rounded-none border border-white/10 hover:border-white/30 text-white/70 hover:text-white transition-all transform hover:rotate-90 duration-300 cursor-pointer"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Arena: Left Nav, Image, Right Nav */}
          <div className="relative flex items-center justify-center flex-grow max-h-[72vh] my-4 pt-4">
            {/* Previous */}
            <button
              onClick={handlePrev}
              className="absolute left-2 md:left-6 p-4 rounded-none border border-white/5 hover:border-white/20 hover:bg-white/5 text-white/70 hover:text-white transition-all z-20 cursor-pointer"
              aria-label="Previous Image"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Core Display Image */}
            <div className="relative w-full max-w-4xl h-full flex items-center justify-center p-2 rounded-none bg-black border border-white/5 overflow-hidden">
              <img
                src={galleryItems[lightboxIndex].url}
                alt={galleryItems[lightboxIndex].title}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-full object-contain rounded-none animate-scale-up"
              />
            </div>

            {/* Next */}
            <button
              onClick={handleNext}
              className="absolute right-2 md:right-6 p-4 rounded-none border border-white/5 hover:border-white/20 hover:bg-white/5 text-white/70 hover:text-white transition-all z-20 cursor-pointer"
              aria-label="Next Image"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Footer Metadata */}
          <div className="flex flex-col md:flex-row md:items-end justify-between py-4 border-t border-white/5 gap-4">
            <div className="flex flex-col">
              <div className="flex items-center gap-2 text-gold-400 font-mono text-[9px] tracking-widest uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{galleryItems[lightboxIndex].location}</span>
              </div>
              <h4 className="font-serif text-2xl text-white font-light tracking-wide mt-1">
                {galleryItems[lightboxIndex].title}
              </h4>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono text-gray-500">
              <div className="flex flex-col items-end">
                <span>SECTOR ZONE</span>
                <span className="text-white font-semibold">[{galleryItems[lightboxIndex].category} REGION]</span>
              </div>
              <div className="w-[1px] h-6 bg-white/10" />
              <div className="flex flex-col items-end">
                <span>CHRONICLE YEAR</span>
                <span className="text-gold-400 font-bold">2026 ACTIVE</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
