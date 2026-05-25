import React, { useState, useEffect } from "react";
import { Compass, Sparkles, Globe, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Destinations", href: "#destinations" },
    { name: "Private Tours", href: "#tours" },
    { name: "Interactive Map", href: "#map-section" },
    { name: "Gallery", href: "#gallery" },
    { name: "Reviews", href: "#reviews" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-obsidian/85 backdrop-blur-xl border-b border-gold-300/10 py-4 shadow-xl shadow-black/30"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a 
          href="#" 
          onClick={(e) => handleLinkClick(e, "#")}
          className="flex items-center gap-3 group"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-full border border-gold-400 group-hover:border-gold-300 transition-colors duration-500">
            <Compass className="w-5 h-5 text-gold-400 group-hover:text-gold-300 transition-colors duration-500 animate-spin-slow" />
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-gold-400 rounded-full animate-pulse" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-lg tracking-[0.2em] text-white uppercase font-semibold leading-tight group-hover:text-gold-300 transition-colors duration-300">
              Aura
            </span>
            <span className="font-mono text-[9px] tracking-[0.3em] text-gold-400 uppercase leading-none">
              Exquisite Journeys
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          <div className="flex items-center gap-8 text-sm font-medium tracking-widest text-gray-300/95 uppercase">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="hover:text-gold-300 transition-colors duration-300 relative py-1 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gradient-to-r from-gold-500 to-gold-400 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>
          <div className="h-4 w-[1px] bg-gold-400/20" />
          <a
            href="#booking"
            onClick={(e) => handleLinkClick(e, "#booking")}
            className="relative px-6 py-2.5 border border-gold-400 group bg-transparent text-[10px] font-mono tracking-[0.25em] uppercase text-gold-400 hover:bg-gold-400 hover:text-black transition-colors duration-500 rounded-none"
          >
            <span className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              VIP Reserve
            </span>
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-white hover:text-gold-400 transition-colors duration-300"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 top-[73px] bg-obsidian/98 backdrop-blur-2xl border-t border-gold-300/10 z-40 transition-all duration-500 flex flex-col justify-between p-8 lg:hidden ${
          mobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-8 pointer-events-none"
        }`}
      >
        <div className="flex flex-col gap-6 text-center pt-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-lg font-serif tracking-widest text-gray-200 uppercase hover:text-gold-400 transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
          <div className="w-12 h-[1px] bg-gold-400/20 mx-auto my-4" />
          <a
            href="#booking"
            onClick={(e) => handleLinkClick(e, "#booking")}
            className="mx-auto inline-flex items-center gap-2 px-8 py-3.5 border border-gold-400 text-gold-400 text-xs font-mono tracking-widest uppercase hover:bg-gold-400 hover:text-black transition-colors duration-500 rounded-none"
          >
            <Sparkles className="w-4 h-4" />
            VIP Booking Deck
          </a>
        </div>

        <div className="flex flex-col items-center gap-2 text-gray-500 text-xs font-mono leading-relaxed text-center pb-12">
          <div className="flex items-center gap-1">
            <Globe className="w-3.5 h-3.5 text-gold-500" />
            <span>EXQUISITE TRAVELS PORTAL v1.4</span>
          </div>
          <span>PERSISTENT PRIVATE CONCIERGE ACCESS</span>
        </div>
      </div>
    </nav>
  );
}
