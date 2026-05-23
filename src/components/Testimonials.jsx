import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import Magnetic from "./Magnetic";

const testimonials = [
  {
    quote: "AURA transformed our wedding into an avant-garde architectural masterpiece. Their dedication to editorial styling and spatial structure was unlike anything our guests had ever experienced.",
    author: "Alessandra & Sterling Vance",
    details: "Tuscany Estate Wedding / 2025",
  },
  {
    quote: "For our luxury brand launch, AURA built a temporary brutalist glass pavilion inside a historic courtyard. The balance between heritage and tech-minimalist design was spectacular.",
    author: "Marcus Sterling",
    details: "CEO of NÈO / Brand Activation Tokyo",
  },
  {
    quote: "Their musical stage curation and sound-light synchronization are world-class. AURA doesn't just manage logistics; they build living cultural monuments that breathe art.",
    author: "Elena Rostova",
    details: "Creative Director / Solstice Ibiza",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir) => ({
      x: dir < 0 ? 80 : -80,
      opacity: 0,
    }),
  };

  const handleNext = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section
      id="testimonials"
      className="relative bg-brand-light-bg py-24 md:py-36 px-[5%] text-brand-text select-none border-b border-brand-border overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start relative z-10">
        
        {/* Left Column: Static Header */}
        <div className="lg:col-span-4 flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center gap-4 text-xs font-semibold tracking-[0.4em] text-brand-gold uppercase mb-2">
              <span>08 / REVIEWS & ACCOLADES</span>
              <span className="w-12 h-[1px] bg-brand-gold" />
            </div>
            <h2 className="font-anton text-[8vw] md:text-[5vw] leading-none uppercase text-brand-text font-extrabold mb-6">
              PATRON CHRONICLES
            </h2>
          </div>
          <div className="text-brand-muted/40 hidden lg:block">
            <Quote size={40} className="text-brand-gold/30 mb-4" />
            <p className="font-sans text-[10px] tracking-[0.25em] uppercase max-w-[200px] leading-relaxed">
              Words of appreciation from our global luxury clients.
            </p>
          </div>
        </div>

        {/* Right Column: Sliding quotes inside glassmorphic card */}
        <div className="lg:col-span-8 flex flex-col justify-between min-h-[350px] bg-brand-bg/50 border border-brand-border p-8 md:p-12">
          
          <div className="relative overflow-hidden flex-grow mb-12">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                className="flex flex-col"
              >
                {/* Quote text */}
                <p className="font-sans text-xl md:text-2xl lg:text-3xl font-light tracking-wide leading-relaxed text-brand-text/90 mb-8 italic">
                  "{testimonials[current].quote}"
                </p>

                {/* Author Info */}
                <div className="flex flex-col border-l border-brand-gold pl-4 py-1">
                  <span className="font-bebas text-xl md:text-2xl tracking-widest text-brand-gold uppercase leading-none font-bold">
                    {testimonials[current].author}
                  </span>
                  <span className="font-sans text-[10px] tracking-[0.25em] uppercase text-brand-muted/40 mt-1 font-semibold">
                    {testimonials[current].details}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-4 pt-6 border-t border-brand-border w-fit">
            <Magnetic range={25}>
              <button
                onClick={handlePrev}
                aria-label="Previous Testimonial"
                className="p-4 border border-brand-border bg-brand-light-bg hover:border-brand-gold hover:text-brand-gold text-brand-text rounded-none transition-colors duration-300 cursor-pointer shadow-sm"
              >
                <ArrowLeft size={14} />
              </button>
            </Magnetic>

            <span className="font-bebas text-base tracking-widest text-brand-muted/40 px-2 select-none">
              {String(current + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
            </span>

            <Magnetic range={25}>
              <button
                onClick={handleNext}
                aria-label="Next Testimonial"
                className="p-4 border border-brand-border bg-brand-light-bg hover:border-brand-gold hover:text-brand-gold text-brand-text rounded-none transition-colors duration-300 cursor-pointer shadow-sm"
              >
                <ArrowRight size={14} />
              </button>
            </Magnetic>
          </div>

        </div>

      </div>
    </section>
  );
}
