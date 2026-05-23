import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import One from "../assets/1.jpg";

const categories = [
  {
    num: "01",
    title: "Weddings",
    tagline: "Haute Couture Love Stories",
    desc: "Bespoke wedding planning and high-society styling.",
    image: One,
  },
  {
    num: "02",
    title: "Music Events",
    tagline: "Acoustic Sublimity & Scale",
    desc: "Set architecture and staging for headliner concerts.",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=600",
  },
  {
    num: "03",
    title: "Corporate Events",
    tagline: "Brutalist Innovation & Networking",
    desc: "Brand launches and executive galas built with modern visual layouts.",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=600",
  },
  {
    num: "04",
    title: "Festivals",
    tagline: "Cultural Soundscapes",
    desc: "Immersive art and sound integration in nature sanctuaries.",
    image:
      "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=600",
  },
  {
    num: "05",
    title: "Private Parties",
    tagline: "Intimate Extravagance",
    desc: "Exclusive birthday soirées and candlelit lounge parties.",
    image:
      "https://images.unsplash.com/photo-1496337589254-7e19d01eae44?q=80&w=600",
  },
  {
    num: "06",
    title: "Luxury Celebrations",
    tagline: "Grand Gala Curation",
    desc: "Bespoke events combining theater, food art, and high fashion.",
    image:
      "https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?q=80&w=600",
  },
];

export default function Categories() {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      id="categories"
      className="relative bg-brand-bg py-24 md:py-36 px-[5%] border-b border-brand-border select-none overflow-hidden"
    >
      {/* Floating Mouse Follower Preview Image */}
      <div
        className="hidden lg:block pointer-events-none fixed z-30"
        style={{ left: 0, top: 0 }}
      >
        <AnimatePresence>
          {hoveredIdx !== null && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
              animate={{
                opacity: 1,
                scale: 1,
                rotate: 3,
                x: mousePos.x + 30,
                y: mousePos.y - 140,
              }}
              exit={{ opacity: 0, scale: 0.8, rotate: -6 }}
              transition={{
                type: "spring",
                stiffness: 180,
                damping: 20,
                mass: 0.15,
              }}
              className="w-65 h-85 overflow-hidden bg-brand-light-bg border border-brand-border p-1.5 shadow-xl"
            >
              <img
                src={categories[hoveredIdx].image}
                alt={categories[hoveredIdx].title}
                className="w-full h-full object-cover filter grayscale contrast-115 brightness-95 transition-all duration-300"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Header Info */}
      <div className="flex flex-col mb-20">
        <div className="flex items-center gap-4 text-xs font-semibold tracking-[0.4em] text-brand-gold uppercase mb-2">
          <span>01 / DISCIPLINE INDEX</span>
          <span className="w-12 h-px bg-brand-gold" />
        </div>
        <h2 className="font-anton text-[8vw] md:text-[5vw] leading-none uppercase text-brand-text font-extrabold">
          OUR CATEGORIES
        </h2>
      </div>

      {/* Rows Grid */}
      <div className="flex flex-col border-t border-brand-border">
        {categories.map((cat, idx) => (
          <div
            key={idx}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            className="group relative flex flex-col md:flex-row justify-between items-start md:items-center py-10 md:py-12 border-b border-brand-border transition-opacity duration-300 cursor-pointer"
            style={{
              opacity: hoveredIdx === null || hoveredIdx === idx ? 1 : 0.35,
            }}
          >
            {/* Number & Title */}
            <div className="flex items-center gap-6 md:gap-12 w-full md:w-auto z-10">
              <span className="font-bebas text-xl md:text-2xl text-brand-gold tracking-widest font-bold">
                {cat.num}
              </span>
              <div className="flex flex-col">
                <h3 className="font-anton text-3xl md:text-5xl lg:text-6xl uppercase tracking-wider transition-colors duration-400 font-extrabold text-stroke group-hover:text-brand-text">
                  {cat.title}
                </h3>
                <span className="font-sans text-[10px] text-brand-muted/40 tracking-[0.2em] uppercase mt-1.5 md:hidden">
                  {cat.tagline}
                </span>
              </div>
            </div>

            {/* Mobile Visual */}
            <div className="w-full h-44 my-4 overflow-hidden md:hidden">
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover filter grayscale contrast-115"
              />
            </div>

            {/* Center Tagline & Desc */}
            <div className="hidden md:block w-1/3 z-10">
              <p className="font-sans text-[10px] font-bold tracking-[0.25em] uppercase text-brand-text mb-1.5">
                {cat.tagline}
              </p>
              <p className="font-sans text-xs text-brand-muted/60 leading-relaxed font-light">
                {cat.desc}
              </p>
            </div>

            {/* Right Link */}
            <div className="flex items-center gap-3 text-brand-text group-hover:text-brand-gold transition-colors duration-300 z-10 self-end md:self-auto">
              <span className="font-sans text-[9px] tracking-[0.35em] uppercase hidden lg:inline opacity-0 group-hover:opacity-100 transition-opacity duration-400 font-bold">
                EXPLORE SECTOR
              </span>
              <motion.div
                whileHover={{ rotate: 45 }}
                transition={{ type: "spring", stiffness: 350 }}
                className="p-3.5 border border-brand-border rounded-full group-hover:border-brand-gold group-hover:bg-brand-gold group-hover:text-brand-dark transition-all duration-300"
              >
                <ArrowUpRight size={16} />
              </motion.div>
            </div>

            {/* Row background highlight */}
            <div className="absolute inset-0 bg-brand-secondary-bg/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          </div>
        ))}
      </div>
    </section>
  );
}
