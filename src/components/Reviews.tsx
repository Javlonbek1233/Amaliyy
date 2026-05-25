import React, { useState, useEffect } from "react";
import { Star, Quote, ChevronLeft, ChevronRight, MessageSquare, Compass } from "lucide-react";
import { reviews } from "../data";

export default function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, 8500);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  return (
    <section id="reviews" className="py-24 bg-[#0A0A0A] border-t border-white/10 relative overflow-hidden">
      {/* Absolute atmospheric graphics */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-16">
          <div className="flex items-center gap-2 text-gold-400 font-mono text-[9px] uppercase tracking-[0.35em]">
            <MessageSquare className="w-4 h-4 text-gold-400" />
            <span>Sovereign Testimonials</span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-white font-light">
            Sovereign Chronicles
          </h2>
          <p className="text-gray-400 text-xs font-light max-w-sm mt-1 leading-relaxed opacity-85">
            Accounts from distinguished global explorers who have experienced our custom bespoke pathways.
          </p>
        </div>

        {/* Carousel Sandbox Frame */}
        <div className="max-w-4xl mx-auto bg-[#0F0F0F] border border-white/10 p-8 md:p-14 rounded-none shadow-2xl relative overflow-hidden flex flex-col md:flex-row gap-8 items-center min-h-[320px]">
          
          {/* Quote watermarks */}
          <Quote className="absolute top-6 right-8 w-24 h-24 text-gold-400/5 rotate-180 pointer-events-none" />
          
          {/* Left panel: Avatar bubble with floating specs */}
          <div className="flex flex-col items-center text-center shrink-0 w-full md:w-1/3">
            <div className="relative w-24 h-24 rounded-none p-1 border border-white/15 mb-4 bg-black">
              <img
                src={reviews[activeIndex].avatar}
                alt={reviews[activeIndex].name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-none"
              />
              <div className="absolute -bottom-1 -right-1 p-1 bg-gold-400 text-black rounded-none border border-black">
                <Compass className="w-3.5 h-3.5 text-black font-bold" />
              </div>
            </div>
            
            <h3 className="font-serif text-lg text-white font-light tracking-wide">
              {reviews[activeIndex].name}
            </h3>
            <span className="text-[10px] font-mono tracking-widest text-gold-400 uppercase leading-relaxed mt-0.5 font-semibold">
              {reviews[activeIndex].role}
            </span>
            <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest leading-none mt-1">
              Departed: {reviews[activeIndex].location}
            </span>
          </div>

          {/* Right Panel: Rating, feedback quote & course title */}
          <div className="flex-grow flex flex-col justify-between gap-6 w-full md:w-2/3">
            <div className="flex flex-col gap-4">
              
              {/* Star Rating list */}
              <div className="flex items-center gap-1.5">
                {Array.from({ length: reviews[activeIndex].rating }).map((_, sitx) => (
                  <Star key={sitx} className="w-3.5 h-3.5 text-gold-400 fill-gold-400" />
                ))}
              </div>

              {/* Core testimonial narrative */}
              <p className="font-serif text-base md:text-lg text-gray-200 font-light italic leading-relaxed">
                "{reviews[activeIndex].reviewText}"
              </p>
            </div>

            {/* Exp link identifier */}
            <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-2">
              <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">
                VVIP EXPEDITION RECORD:{" "}
                <span className="text-white font-medium">{reviews[activeIndex].tourName}</span>
              </span>

              {/* Manual slideshow controllers */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="p-2 border border-gold-400 text-gold-400 hover:bg-gold-500 hover:text-black hover:border-gold-500 rounded-none transition-all duration-300 scale-90 cursor-pointer"
                  aria-label="Previous review"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-2 border border-gold-400 text-gold-400 hover:bg-gold-500 hover:text-black hover:border-gold-500 rounded-none transition-all duration-300 scale-90 cursor-pointer"
                  aria-label="Next review"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Pagination indicator points */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {reviews.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`h-1 transition-all duration-300 cursor-pointer ${
                idx === activeIndex ? "w-8 bg-gold-400" : "w-2 bg-gray-700 hover:bg-gray-400"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
