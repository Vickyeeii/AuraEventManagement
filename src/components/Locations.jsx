import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const locations = [
  {
    city: "Kochi",
    coords: "9.9312° N, 76.2673° E",
    tagline: "Coastal Heritage & Spices",
    image: "https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?q=80&w=600",
  },
  {
    city: "Bangalore",
    coords: "12.9716° N, 77.5946° E",
    tagline: "Silicon Garden Scenography",
    image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?q=80&w=600",
  },
  {
    city: "Chennai",
    coords: "13.0827° N, 80.2707° E",
    tagline: "Classical Soundscapes",
    image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=600",
  },
  {
    city: "Mumbai",
    coords: "19.0760° N, 72.8777° E",
    tagline: "High-Society Glamour",
    image: "https://images.unsplash.com/photo-1566552881560-0be862a7c445?q=80&w=600",
  },
];

export default function Locations() {
  const [activeIdx, setActiveIdx] = useState(null);

  return (
    <section
      id="locations"
      className="relative bg-[#000000] text-[#FFFFFF] py-24 md:py-36 px-[5%] select-none overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start relative z-10">
        
        {/* Left Side: Editorial coordinates */}
        <div className="lg:col-span-4 flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center gap-4 text-xs font-semibold tracking-[0.4em] text-brand-gold uppercase mb-2">
              <span>03 / GEOGRAPHICAL REACH</span>
              <span className="w-12 h-px bg-brand-gold" />
            </div>
            <h2 className="font-anton text-[8vw] md:text-[5vw] leading-none uppercase text-white font-extrabold mb-8">
              OUR LOCATIONS
            </h2>
            <p className="max-w-xs font-sans text-xs tracking-wider text-[#B9B9B9]/60 leading-relaxed font-light">
              Operating custom production nodes across India's cultural hubs, crafting spatial event structures customized to each landscape's natural elements.
            </p>
          </div>
        </div>

        {/* Right Side: Stacked City Listing */}
        <div className="lg:col-span-8 flex flex-col w-full border-t border-white/10">
          {locations.map((loc, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setActiveIdx(idx)}
              onMouseLeave={() => setActiveIdx(null)}
              className="group relative flex flex-col md:flex-row justify-between items-start md:items-center py-8 md:py-10 border-b border-white/10 transition-colors duration-300 cursor-pointer"
            >
              {/* City Title */}
              <div className="flex items-baseline gap-6 z-10">
                <span className="font-bebas text-lg text-brand-gold tracking-widest font-bold">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="font-anton text-4xl md:text-6xl uppercase tracking-widest text-[#FFFFFF] group-hover:text-brand-gold transition-colors duration-400 font-extrabold leading-none">
                  {loc.city}
                </h3>
              </div>

              {/* Tagline & coordinates details */}
              <div className="mt-4 md:mt-0 flex flex-col md:text-right z-10 text-[#B9B9B9]/70 group-hover:text-white transition-colors duration-300">
                <span className="font-sans text-[10px] tracking-[0.2em] uppercase font-bold text-brand-gold">
                  {loc.tagline}
                </span>
                <span className="font-sans text-xs font-light mt-1 uppercase tracking-widest">
                  {loc.coords}
                </span>
              </div>

              {/* Floating thumbnail preview on hover */}
              <AnimatePresence>
                {activeIdx === idx && (
                  <motion.div
                    initial={{ opacity: 0, x: -30, scale: 0.9 }}
                    animate={{ opacity: 0.9, x: -50, scale: 1 }}
                    exit={{ opacity: 0, x: -30, scale: 0.9 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="hidden lg:block absolute right-[35%] w-[160px] h-[100px] border border-white/20 p-1 bg-[#111111] pointer-events-none z-20 shadow-2xl overflow-hidden"
                  >
                    <img
                      src={loc.image}
                      alt={loc.city}
                      className="w-full h-full object-cover filter grayscale contrast-125"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
