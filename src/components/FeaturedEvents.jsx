import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";
import Magnetic from "./Magnetic";

const featured = [
  {
    name: "L'AURA GALA",
    location: "PARIS, FR",
    type: "LUXURY CELEBRATION",
    year: "20 / 26",
    desc: "An avant-garde luxury fashion runway and charity gala under a brutalist glass pavilion.",
    image: "https://images.unsplash.com/photo-1505232458627-539c979365d5?q=80&w=1000",
  },
  {
    name: "SOLSTICE FESTIVAL",
    location: "IBIZA, ES",
    type: "MUSIC FESTIVAL",
    year: "20 / 26",
    desc: "A sunset-to-sunrise electronic music sanctuary celebrating global artists and set designs.",
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1000",
  },
  {
    name: "NEO-METROPOLIS",
    location: "TOKYO, JP",
    type: "BRAND ACTIVATION",
    year: "20 / 26",
    desc: "A futuristic tech brand launch featuring generative AI projections and light pathways.",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1000",
  },
  {
    name: "TUSCANY VOWS",
    location: "FLORENCE, IT",
    type: "LUXURY WEDDING",
    year: "20 / 26",
    desc: "A minimal editorial estate wedding overlooking Tuscan vineyards under 10,000 candles.",
    image: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?q=80&w=1000",
  },
];

export default function FeaturedEvents() {
  const [hoveredIdx, setHoveredIdx] = useState(0);

  return (
    <section id="featured" className="relative bg-brand-bg py-20 md:py-32 px-[5%] border-b border-brand-border select-none">
      
      {/* Header Info */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16">
        <div>
          <div className="flex items-center gap-4 text-xs font-semibold tracking-[0.4em] text-brand-gold uppercase mb-2">
            <span>02 / SELECTED CASES</span>
            <span className="w-12 h-[1px] bg-brand-gold" />
          </div>
          <h2 className="font-anton text-[8vw] md:text-[5vw] leading-none uppercase text-brand-text font-extrabold">
            FEATURED BLUEPRINTS
          </h2>
        </div>
        <p className="max-w-xs font-sans text-xs tracking-wider text-brand-text/50 leading-relaxed font-light mt-4 md:mt-0 uppercase">
          Operating custom production nodes across global sectors, compiling spatial blueprints tailored to each culture.
        </p>
      </div>

      {/* Accordion Panels Container */}
      <div className="flex flex-col md:flex-row w-full h-[550px] md:h-[650px] border border-brand-border bg-neutral-900 overflow-hidden relative">
        {featured.map((event, idx) => {
          const isActive = hoveredIdx === idx;
          return (
            <div
              key={idx}
              onMouseEnter={() => setHoveredIdx(idx)}
              onClick={() => setHoveredIdx(idx)}
              className={`relative h-1/4 md:h-full border-b md:border-b-0 md:border-r last:border-b-0 last:border-r-0 border-brand-border overflow-hidden cursor-pointer transition-all duration-700 ease-[0.16,1,0.3,1] ${
                isActive 
                  ? "flex-[3.5] h-[280px] md:h-full" 
                  : "flex-[0.6] h-[90px] md:h-full"
              }`}
            >
              {/* Background image container */}
              <div className="absolute inset-0 w-full h-full">
                <img
                  src={event.image}
                  alt={event.name}
                  className={`w-full h-full object-cover transition-all duration-700 ease-out ${
                    isActive ? "scale-105 filter grayscale-0 brightness-90" : "scale-100 filter grayscale contrast-125 brightness-50"
                  }`}
                  loading="lazy"
                />
                {/* Dark tint gradient overlay */}
                <div className={`absolute inset-0 transition-opacity duration-700 ${
                  isActive ? "bg-gradient-to-t from-black/85 via-black/30 to-black/40 opacity-100" : "bg-black/50 opacity-100"
                }`} />
              </div>

              {/* Panel content wrapper */}
              <div className="absolute inset-0 flex flex-col justify-between p-5 md:p-8 text-white z-10 select-none">
                
                {/* Top Section */}
                <div className="flex justify-between items-center w-full">
                  <div className="flex items-center gap-3">
                    <span className="font-anton text-lg md:text-xl text-brand-gold tracking-widest font-extrabold leading-none">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    {isActive && (
                      <motion.span
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4 }}
                        className="bg-white/10 border border-white/20 text-white font-sans text-[8px] font-bold tracking-[0.25em] px-2 py-0.5 uppercase rounded-none"
                      >
                        {event.type}
                      </motion.span>
                    )}
                  </div>
                  
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4 }}
                      className="flex items-center gap-1 font-sans text-[10px] text-white/60 tracking-widest font-semibold uppercase"
                    >
                      <MapPin size={10} className="text-brand-gold" />
                      <span>{event.location}</span>
                    </motion.div>
                  )}
                </div>

                {/* Center Content for Inactive Panel (Rotated vertical label on desktop) */}
                {!isActive && (
                  <div className="flex-grow flex items-center justify-between md:justify-center w-full">
                    {/* Mobile: horizontal minimal text */}
                    <div className="flex md:hidden justify-between items-center w-full">
                      <span className="font-bebas text-lg tracking-widest uppercase text-white/70">
                        {event.name}
                      </span>
                      <span className="font-sans text-[9px] tracking-widest text-white/40 uppercase">
                        {event.location}
                      </span>
                    </div>

                    {/* Desktop: rotated vertical text */}
                    <span className="hidden md:block font-bebas text-lg md:text-xl tracking-[0.3em] text-white/50 uppercase origin-center rotate-90 whitespace-nowrap">
                      {event.name}
                    </span>
                  </div>
                )}

                {/* Bottom Content for Active Panel (Title, Desc, CTA link) */}
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                    className="flex flex-col w-full text-left"
                  >
                    <span className="font-sans text-[9px] tracking-[0.3em] text-brand-gold font-bold uppercase mb-1">
                      PROJECT PROFILE
                    </span>
                    <h3 className="font-anton text-3xl md:text-4xl lg:text-5xl uppercase tracking-wider font-extrabold leading-none text-white">
                      {event.name}
                    </h3>
                    
                    <p className="font-sans text-[11px] md:text-xs text-white/70 leading-relaxed font-light mt-3 max-w-sm md:max-w-md">
                      {event.desc}
                    </p>

                    <div className="mt-5 w-fit group/link">
                      <Magnetic range={25}>
                        <span className="flex items-center gap-2 font-sans text-[9px] tracking-[0.3em] uppercase font-bold text-brand-gold hover:text-white transition-colors">
                          CASE DIRECTORY
                          <ArrowRight size={10} className="transform transition-transform group-hover/link:translate-x-1" />
                        </span>
                      </Magnetic>
                    </div>
                  </motion.div>
                )}

              </div>

            </div>
          );
        })}
      </div>

    </section>
  );
}
