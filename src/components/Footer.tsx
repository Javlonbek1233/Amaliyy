import React, { useState } from "react";
import { Compass, Sparkles, Mail, Send, CheckCircle, Globe } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [newsSuccess, setNewsSuccess] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setNewsSuccess(true);
      setEmail("");
    }
  };

  const quickNav = [
    { name: "Sovereign Atolls", href: "#destinations" },
    { name: "Private Expeditions", href: "#tours" },
    { name: "Vector Blueprint", href: "#map-section" },
    { name: "Visual Chronicles", href: "#gallery" },
    { name: "Traveler Reviews", href: "#reviews" }
  ];

  return (
    <footer className="bg-black border-t border-white/10 pt-20 pb-12 relative overflow-hidden">
      {/* Delicate coordinate background watermark in margins */}
      <div className="absolute right-12 bottom-12 font-mono text-[8px] text-gold-500/15 tracking-widest text-right select-none pointer-events-none">
        AURA GLOBAL OPERATIONS SECURE SECTOR CHRONICLE v1.4<br />
        [UTC SYSTEM CONNECT: SECURE CHIP-LINKED GATEWAYS ACTIVE]
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        
        {/* Brand Mission Column */}
        <div className="flex flex-col gap-6 md:col-span-1.5">
          <a href="#" className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-8 h-8 rounded-none border border-gold-400">
              <Compass className="w-4 h-4 text-gold-400 animate-spin-slow" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-base tracking-[0.2em] text-white uppercase font-bold leading-tight">
                Aura
              </span>
              <span className="font-mono text-[8px] tracking-[0.3em] text-gold-400 uppercase leading-none">
                Exquisite Journeys
              </span>
            </div>
          </a>

          <p className="text-gray-400 text-xs font-light leading-relaxed max-w-sm">
            Forging unmatched paths across remote atolls, historic clifftops, and polar peaks. We design high-integrity journeys where privacy is absolute, schedules are yours, and luxury is primordial.
          </p>

          <div className="flex items-center gap-2 text-xs text-gray-400 font-mono tracking-wider">
            <Globe className="w-4 h-4 text-gold-400 animate-pulse" />
            <span>EXQUISITE CONCIERGE: GLOBAL ACTIVE</span>
          </div>
        </div>

        {/* Quick Nav Links */}
        <div className="flex flex-col gap-4">
          <span className="font-mono text-[9px] text-gold-400 tracking-[0.25em] uppercase font-bold">
            CURATED GATEWAYS
          </span>
          <ul className="flex flex-col gap-2.5 text-xs text-gray-450">
            {quickNav.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="hover:text-gold-400 transition-colors duration-300 flex items-center gap-1.5 group"
                >
                  <span className="w-1 h-1 rounded-none bg-gold-400 scale-0 group-hover:scale-100 transition-transform" />
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal & Compliance indicators */}
        <div className="flex flex-col gap-4">
          <span className="font-mono text-[9px] text-gold-400 tracking-[0.25em] uppercase font-bold">
            RESERVE INTEL
          </span>
          <ul className="flex flex-col gap-2.5 text-xs text-gray-455 font-light">
            <li>
              <a href="#" className="hover:text-gold-400 transition-colors">VIP Aviation Protocol</a>
            </li>
            <li>
              <a href="#" className="hover:text-gold-400 transition-colors">Yacht Inbound Rules</a>
            </li>
            <li>
              <a href="#" className="hover:text-gold-400 transition-colors">Sovereign Asset Guarantee</a>
            </li>
            <li>
              <a href="#" className="hover:text-gold-400 transition-colors">Privacy Ledger Grid</a>
            </li>
            <li>
              <a href="#" className="hover:text-gold-400 transition-colors">Concierge Wire Channels</a>
            </li>
          </ul>
        </div>

        {/* Newsletter Signup form */}
        <div className="flex flex-col gap-4">
          <span className="font-mono text-[9px] text-gold-400 tracking-[0.25em] uppercase font-bold">
            THE CHRONIC RESIDENCY
          </span>
          <p className="text-gray-400 text-xs font-light leading-relaxed">
            Subscribe to receive private announcements regarding newly opened retreats, secluded expeditions, and luxury seaplane slots.
          </p>

          {newsSuccess ? (
            <div className="p-3 bg-gold-950/25 border border-gold-400/20 rounded-none flex items-center gap-2 text-xs text-gold-400 animate-scale-up">
              <CheckCircle className="w-4 h-4 shrink-0 text-gold-400" />
              <span>Registered to Private Bulletins list.</span>
            </div>
          ) : (
            <form onSubmit={handleNewsletter} className="flex gap-2 bg-[#0F0F0F] border border-white/10 p-1.5 rounded-none w-full">
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Secure Email..."
                className="bg-transparent text-white text-xs p-2 flex-grow focus:outline-none placeholder-gray-500 border-0"
              />
              <button
                type="submit"
                className="p-2 px-3 bg-gold-500 hover:bg-gold-400 text-black rounded-none transition-colors cursor-pointer"
                aria-label="Send newsletter form"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-mono text-gray-500">
        <span>© 2026 AURA EXQUISITE JOURNEYS LTD. ALL RIGHTS RESERVED WORLDWIDE.</span>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-white">TERMS OF CONDUCT</a>
          <span className="text-gray-750">|</span>
          <a href="#" className="hover:text-white">SECURE REGISTRY POLICIES</a>
          <span className="text-gray-750">|</span>
          <a href="#" className="hover:text-white">TRUST SHIELD</a>
        </div>
      </div>
    </footer>
  );
}
