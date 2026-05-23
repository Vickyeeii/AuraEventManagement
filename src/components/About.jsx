import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function About() {
  const containerRef = useRef(null);

  // Parallax transform setup
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative bg-brand-bg py-24 md:py-36 px-[5%] select-none border-b border-brand-border overflow-hidden"
    >
      {/* Sticky Grid Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-start relative">
        
        {/* Left: Sticky Image Frame */}
        <div className="lg:col-span-6 w-full lg:sticky lg:top-28">
          <div className="relative w-full aspect-[3/4] overflow-hidden border border-brand-border bg-brand-light-bg p-2 shadow-md">
            <div className="w-full h-full overflow-hidden relative">
              <motion.img
                style={{ scale: imgScale, y: imgY }}
                src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1000"
                alt="Haute Couture Event Concept Design"
                className="absolute inset-0 w-full h-full object-cover filter grayscale contrast-110 brightness-95"
              />
              <div className="absolute inset-0 bg-[#000000]/5 pointer-events-none" />
            </div>

            {/* Float badge */}
            <div className="absolute bottom-6 left-6 bg-brand-gold text-white px-4 py-2 text-[9px] tracking-[0.3em] font-black uppercase border border-brand-border">
              AURA PLATFORM / EST. 2018
            </div>
          </div>
        </div>

        {/* Right: Storytelling Manifesto */}
        <div className="lg:col-span-6 flex flex-col justify-start">
          
          <div className="flex items-center gap-4 text-xs font-semibold tracking-[0.4em] text-brand-gold uppercase mb-6">
            <span>05 / PLATFORM MANIFESTO</span>
            <span className="w-12 h-px bg-brand-gold" />
          </div>

          {/* Statement Typography */}
          <h2 className="font-anton text-[7vw] md:text-[4vw] lg:text-[3.5vw] leading-[1.05] uppercase text-brand-text mb-10 tracking-wide font-extrabold">
            WE CONNECT PEOPLE<br />
            <span className="text-stroke text-brand-text">THROUGH EVENTS,</span> <br />
            MUSIC, & CULTURE.
          </h2>

          {/* Philosophy details */}
          <div className="flex flex-col gap-8 font-sans text-xs md:text-sm text-brand-muted/70 leading-relaxed font-light">
            <p className="font-medium text-brand-text text-sm md:text-base border-l-2 border-brand-gold pl-6 py-1">
              Aura operates at the intersection of haute couture styling, architectural scenography, and immersive culinary curation. We curate events as sensory design spaces.
            </p>
            <p>
              We view planning through the eye of fashion art directors. Rather than repeating layouts, we build custom environments that respond directly to the natural acoustics, landscape features, and history of the locations. From coastal Kochi heritages to garden summits in Bangalore, our work is defined by contrast and visual harmony.
            </p>
            <p>
              Every element—from custom stage projections, sync-coded laser designs, and luxury staging to curated artist coordination—is managed under our direct creative control. We collaborate with a limited client list annually, guaranteeing absolute commitment to spatial design, detail execution, and VIP logistics.
            </p>
          </div>

          {/* Signature details */}
          <div className="mt-16 flex items-center justify-between border-t border-brand-border pt-10">
            <div>
              <div className="font-bebas text-4xl text-brand-gold tracking-widest leading-none mb-1 font-bold">
                AURA STUDIO
              </div>
              <div className="text-[8px] tracking-[0.35em] text-brand-muted/40 uppercase font-semibold">
                CREATIVE DISCIPLINE DIRECTORS
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] tracking-widest text-brand-muted/60 uppercase font-medium">
                MUMBAI / CHENNAI / KOCHI
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
