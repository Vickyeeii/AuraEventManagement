import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import Magnetic from "./Magnetic";
import heroImage from "../assets/herosection.webp";

export default function Hero() {
  const containerRef = useRef(null);

  // Parallax transform binding on scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  const handleScrollTo = (id) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col justify-between bg-brand-bg pt-28 pb-12 px-[5%] overflow-hidden select-none border-b border-brand-border"
    >
      {/* Editorial Grid Lines */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-30 flex justify-between px-[5%]">
        <div className="w-px h-full bg-brand-border" />
        <div className="w-px h-full bg-brand-border hidden md:block" />
        <div className="w-px h-full bg-brand-border" />
      </div>

      {/* Top Section: Full-Width Typographic Header */}
      <div className="relative z-10 w-full flex flex-col items-start border-b border-brand-border pb-4 mt-4">
        <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.4em] text-brand-gold uppercase mb-2">
          <Sparkles size={10} className="animate-spin-slow text-brand-gold" />
          <span>AURA EVENT PLATFORM</span>
        </div>

        <h1 className="font-anton text-[8.5vw] lg:text-[7vw] leading-none uppercase text-brand-text tracking-[0.03em] w-full flex justify-between items-baseline font-black select-none">
          <span>FIND YOUR VIBE</span>
          <span className="text-stroke text-brand-text hidden md:inline">
            CULTURE
          </span>
          <span className="text-brand-gold">.</span>
        </h1>
      </div>

      {/* Middle Section: Widescreen Cinematic Image */}
      <motion.div
        data-cursor="view"
        onClick={() => handleScrollTo("#featured")}
        className="relative w-full aspect-16/7 md:aspect-21/8 overflow-hidden border border-brand-border bg-neutral-950 p-1.5 shadow-md my-8 z-10 cursor-pointer"
      >
        <div className="w-full h-full overflow-hidden relative">
          <motion.img
            style={{ scale: imageScale, y: imageY }}
            src={heroImage}
            alt="Cinematic luxury dinner event under lights"
            className="absolute inset-0 w-full h-full object-cover filter grayscale contrast-110 brightness-95 hover:grayscale-0 transition-all duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-brand-dark/10 pointer-events-none" />
        </div>
      </motion.div>

      {/* Bottom Section: Three-Column Swiss Directory */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-12 w-full pt-6 bg-brand-bg/40 p-4 border border-brand-border">
        {/* Column 1: Philosophy */}
        <div className="flex flex-col text-left">
          <span className="font-sans text-[9px] font-bold tracking-[0.25em] text-brand-gold uppercase mb-3 block">
            [01 / MANIFESTO]
          </span>
          <p className="font-sans text-xs text-brand-muted/70 leading-relaxed font-light">
            We connect people through events, music, and culture. Designing
            bespoke set architectures and immersive visual environments around
            the globe.
          </p>
        </div>

        {/* Column 2: Coordinates */}
        <div className="flex flex-col text-left">
          <span className="font-sans text-[9px] font-bold tracking-[0.25em] text-brand-gold uppercase mb-3 block">
            [02 / COORDINATES]
          </span>
          <p className="font-sans text-xs text-brand-muted/70 leading-relaxed font-light uppercase tracking-wider">
            19.0760° N, 72.8777° E • MUMBAI HQ <br />
            BLUEPRINT ARCHIVE ISSUE 01 / EDITION 2026
          </p>
        </div>

        {/* Column 3: Dispatch Link CTAs */}
        <div className="flex flex-col text-left justify-between h-full">
          <span className="font-sans text-[9px] font-bold tracking-[0.25em] text-brand-gold uppercase mb-3 block">
            [03 / DISPATCH]
          </span>

          <div className="flex flex-col gap-2.5 items-start">
            <Magnetic range={15}>
              <button
                onClick={() => handleScrollTo("#contact")}
                className="font-sans text-[10px] tracking-[0.3em] uppercase font-bold text-brand-text hover:text-brand-gold transition-colors flex items-center gap-1 cursor-pointer"
              >
                START COLLABORATION →
              </button>
            </Magnetic>
            <Magnetic range={15}>
              <button
                onClick={() => handleScrollTo("#featured")}
                className="font-sans text-[10px] tracking-[0.3em] uppercase font-bold text-brand-text hover:text-brand-gold transition-colors flex items-center gap-1 cursor-pointer"
              >
                EXPLORE ARCHIVE →
              </button>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
