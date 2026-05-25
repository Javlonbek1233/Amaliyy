import React, { useState } from "react";
import { Star, MapPin, X, Calendar, Activity, ChefHat, Check, ArrowDown, Award, Sparkles } from "lucide-react";
import { destinations } from "../data";
import { Destination } from "../types";

interface DestinationsProps {
  onPreSelectDest: (destId: string, customTier?: string) => void;
}

export default function Destinations({ onPreSelectDest }: DestinationsProps) {
  const [selectedDest, setSelectedDest] = useState<Destination | null>(null);

  const handleOpenItinerary = (dest: Destination) => {
    setSelectedDest(dest);
  };

  const handleCloseItinerary = () => {
    setSelectedDest(null);
  };

  const handleBookSelected = (destId: string) => {
    onPreSelectDest(destId, "Royal Sovereign");
    setSelectedDest(null);
    const target = document.querySelector("#booking");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="destinations" className="py-24 max-w-7xl mx-auto px-6 md:px-12 relative">
      {/* Decorative vertical coordinates line */}
      <div className="absolute left-6 md:left-12 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent pointer-events-none" />

      {/* Title */}
      <div className="flex flex-col gap-3 mb-16 text-center md:text-left md:pl-8">
        <span className="font-mono text-[9px] text-gold-400 tracking-[0.40em] uppercase block">
          CURATED PORTFOLIO
        </span>
        <h2 className="font-serif text-4xl md:text-6xl text-white font-light tracking-tight">
          Destinations of Distinction
        </h2>
        <div className="h-[1px] w-24 bg-gold-400 mt-2 hidden md:block" />
      </div>

      {/* Dynamic Bento-Style Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:pl-8">
        {destinations.map((dest, idx) => (
          <div
            key={dest.id}
            onClick={() => handleOpenItinerary(dest)}
            className={`group relative overflow-hidden rounded-none border border-white/10 bg-[#0F0F0F] hover:border-gold-400/40 transition-all duration-700 ease-out flex flex-col cursor-pointer shadow-lg hover:shadow-2xl hover:shadow-black/80 ${
              idx % 3 === 1 ? "lg:-translate-y-4" : ""
            }`}
          >
            {/* Image viewport with reveal effect */}
            <div className="relative overflow-hidden aspect-[4/3] w-full">
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-black/30 w-full h-full z-10" />
              <img
                src={dest.image}
                alt={dest.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />
              {/* Luxury gold micro-accent corner */}
              <div className="absolute top-4 left-4 z-20 py-1 px-3 rounded-none bg-black/90 backdrop-blur-md border border-white/10 flex items-center gap-1">
                <Star className="w-3 h-3 text-gold-400 fill-gold-400" />
                <span className="font-mono text-[10px] text-white font-bold">{dest.rating}</span>
              </div>
              <div className="absolute bottom-4 right-4 z-20 py-1.5 px-3 rounded-none bg-gold-500 text-black font-mono text-[9px] uppercase tracking-widest font-semibold">
                {dest.costRange}
              </div>
            </div>

            {/* Content info */}
            <div className="p-6 md:p-8 flex flex-col flex-grow justify-between gap-6">
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-[9px] text-gold-400 tracking-[0.25em] uppercase">
                  {dest.region}
                </span>
                <h3 className="font-serif text-2xl text-white font-light tracking-wide group-hover:text-gold-400 transition-colors duration-300">
                  {dest.title}
                </h3>
                <p className="text-gray-400 text-xs font-light leading-relaxed mt-2 line-clamp-3 opacity-85">
                  {dest.description}
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <div className="h-[1px] w-full bg-white/10" />
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest">
                    DURATION: {dest.duration}
                  </span>
                  <span className="text-gold-400 text-[10px] font-mono tracking-widest uppercase group-hover:text-white flex items-center gap-1.5">
                    VIEW ITINERARY
                    <span className="text-gold-400 group-hover:translate-x-1 inline-block transition-transform">→</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* IMMERSIVE OVERLAY MODAL FOR ITINERARY */}
      {selectedDest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/95 backdrop-blur-md animate-fade-in">
          <div className="relative bg-[#0F0F0F] border border-white/10 max-w-5xl w-full max-h-[90vh] overflow-y-auto rounded-none shadow-2xl shadow-black/90 flex flex-col lg:flex-row">
            
            {/* Modal Left: Large Scenic Banner */}
            <div className="lg:w-2/5 relative min-h-[250px] lg:min-h-full">
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-black/30 lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#0F0F0F] z-10" />
              <img
                src={selectedDest.image}
                alt={selectedDest.title}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute bottom-6 left-6 right-6 z-20 flex flex-col gap-2">
                <div className="py-1 px-3 w-max rounded-none bg-gold-500 text-black font-mono text-[9px] uppercase tracking-widest font-bold">
                  {selectedDest.costRange} SUBLIME TIER
                </div>
                <span className="font-mono text-[9px] text-gold-200 tracking-[0.2em] uppercase leading-none">
                  {selectedDest.region}
                </span>
                <h4 className="font-serif text-3xl text-white font-light tracking-wide">
                  {selectedDest.title}
                </h4>
              </div>
            </div>

            {/* Modal Right: Detailed chronological list & custom bookings */}
            <div className="lg:w-3/5 p-6 md:p-10 flex flex-col justify-between gap-8 h-full relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_10%,#C5A059_0%,transparent_50%)] opacity-[0.05] pointer-events-none" />

              {/* Close Button top-right */}
              <button
                onClick={handleCloseItinerary}
                className="absolute top-6 right-6 p-2 rounded-none border border-white/10 bg-black text-gold-400 hover:text-white hover:border-gold-400 transition-colors duration-300 z-30 cursor-pointer"
                aria-label="Close details"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col gap-6 relative z-10">
                <div>
                  <div className="flex items-center gap-2 text-gold-500 font-mono text-[9px] tracking-[0.25em] uppercase mb-1">
                    <Award className="w-4 h-4" />
                    <span>CHRONOLOGY OF COMFORT</span>
                  </div>
                  <h5 className="font-serif text-2xl text-white font-light">
                    Your Curated Day-By-Day Itinerary
                  </h5>
                </div>

                {/* Day list */}
                <div className="flex flex-col gap-4 max-h-[280px] overflow-y-auto pr-2 custom-scrollbar">
                  {selectedDest.itinerary.map((dayItem) => (
                    <div
                      key={dayItem.day}
                      className="p-4 rounded-none bg-[#141414] border border-white/5 hover:border-white/10 transition-all"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-mono text-[10px] font-semibold px-2.5 py-1 rounded-none bg-gold-500 text-black">
                          DAY {dayItem.day}
                        </span>
                        <h6 className="font-serif text-sm text-white tracking-wide font-medium">
                          {dayItem.title}
                        </h6>
                      </div>
                      <p className="text-gray-400 text-xs font-light leading-relaxed pl-1 opacity-90">
                        {dayItem.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="h-[1px] w-full bg-white/10" />

                {/* Bespoke services selection preview */}
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-[9px] text-gold-400 tracking-[0.2em] uppercase flex items-center gap-1.5 font-bold">
                    <Sparkles className="w-3.5 h-3.5" />
                    EXQUISITE INCLUSIONS
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
                    {selectedDest.customServices.map((service, sitx) => (
                      <div key={sitx} className="flex items-center gap-2 text-xs text-gray-300">
                        <Check className="w-4 h-4 text-gold-400 shrink-0" />
                        <span className="font-light truncate">{service}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Instant prefill redirect action */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-4 pt-4 border-t border-white/10 relative z-10">
                <div className="flex flex-col">
                  <span className="font-mono text-[9px] text-gray-500 tracking-widest uppercase">
                    ESTIMATED LAUNCH CHARGE
                  </span>
                  <span className="text-white text-xl font-mono font-bold tracking-wide">
                    ${selectedDest.basePrice.toLocaleString()}{" "}
                    <span className="text-xs text-gold-400 font-light font-serif">USD / Base</span>
                  </span>
                </div>

                <button
                  onClick={() => handleBookSelected(selectedDest.id)}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-none bg-gold-500 text-black font-mono text-[10px] font-bold uppercase tracking-[0.2em] hover:brightness-110 active:scale-95 transition-all border border-gold-500 cursor-pointer"
                >
                  PREFILL CONFIGURATOR
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
