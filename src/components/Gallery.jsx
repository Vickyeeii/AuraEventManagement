import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, X, ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import Magnetic from "./Magnetic";
import One from "../assets/1.jpg";

const CustomInstagramIcon = ({ size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const images = [
  // Left Column Images
  {
    src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200",
    caption: "Grand Ballroom Reception Dinner",
    tag: "@aura.luxury",
    column: "left",
    aspect: "aspect-[3/4]",
  },
  {
    src: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?q=80&w=800",
    caption: "Candelabra & Floral Table Scenography",
    tag: "@aura.weddings",
    column: "left",
    aspect: "aspect-square",
  },
  {
    src: "https://images.unsplash.com/photo-1519225495810-7512c696505a?q=80&w=1200",
    caption: "Tuscan Vineyard Estate Ceremony",
    tag: "@aura.weddings",
    column: "left",
    aspect: "aspect-[3/4]",
  },
  // Center Column Images
  {
    src: One,
    caption: "Editorial Fashion Catwalk",
    tag: "@aura.runway",
    column: "center",
    aspect: "aspect-[3/4]",
  },
  {
    src: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200",
    caption: "Horizon Sound & Laser Staging",
    tag: "@aura.festivals",
    column: "center",
    aspect: "aspect-video",
  },
  {
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800",
    caption: "Glass Greenhouse Altar Arch",
    tag: "@aura.weddings",
    column: "center",
    aspect: "aspect-[3/4]",
  },
  // Right Column Images
  {
    src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=800",
    caption: "Champagne Toast & Sparkler Soirée",
    tag: "@aura.parties",
    column: "right",
    aspect: "aspect-square",
  },
  {
    src: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?q=80&w=800",
    caption: "Bespoke Floral Ceremony Details",
    tag: "@aura.luxury",
    column: "right",
    aspect: "aspect-[3/4]",
  },
  {
    src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200",
    caption: "PR Gala Press Launch",
    tag: "@aura.corporate",
    column: "right",
    aspect: "aspect-[3/4]",
  },
];

export default function Gallery() {
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Track scroll position over the entire gallery section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Dual-Scrolling vertical columns. Left & Right slide up, Center slides down
  const yLeft = useTransform(scrollYProgress, [0, 1], isMobile ? ["0px", "0px"] : ["0px", "-160px"]);
  const yCenter = useTransform(scrollYProgress, [0, 1], isMobile ? ["0px", "0px"] : ["-160px", "0px"]);
  const yRight = useTransform(scrollYProgress, [0, 1], isMobile ? ["0px", "0px"] : ["0px", "-240px"]);

  const handleImageClick = (item) => {
    const idx = images.findIndex((img) => img.src === item.src);
    if (idx !== -1) {
      setLightboxIdx(idx);
    }
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setLightboxIdx((prev) => (prev + 1) % images.length);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setLightboxIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  const leftColumnImages = images.filter((img) => img.column === "left");
  const centerColumnImages = images.filter((img) => img.column === "center");
  const rightColumnImages = images.filter((img) => img.column === "right");

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative bg-brand-bg py-24 md:py-36 px-[5%] text-brand-text select-none overflow-hidden border-b border-brand-border"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 gap-6">
        <div>
          <div className="flex items-center gap-4 text-xs font-semibold tracking-[0.4em] text-brand-gold uppercase mb-2">
            <span>07 / DIGITAL DIARY</span>
            <span className="w-12 h-px bg-brand-gold" />
          </div>
          <h2 className="font-anton text-[8vw] md:text-[5vw] leading-none uppercase text-brand-text font-extrabold">
            FOLLOW OUR JOURNEY
          </h2>
        </div>

        {/* Instagram CTA */}
        <Magnetic range={35}>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-6 py-3 border border-brand-border bg-brand-light-bg hover:border-brand-gold hover:text-brand-gold transition-colors duration-300 font-sans text-xs uppercase tracking-widest font-bold cursor-pointer shadow-sm"
          >
            <CustomInstagramIcon size={16} />
            <span>@aura.events</span>
            <ArrowUpRight size={14} />
          </a>
        </Magnetic>
      </div>

      {/* Multi-Track Parallax Gallery Wrapper */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 h-auto md:h-[800px] overflow-visible md:overflow-hidden relative border border-brand-border bg-brand-light-bg/10 p-4 md:p-6 shadow-sm">
        
        {/* Left Column (Slides UP on scroll) */}
        <motion.div style={{ y: yLeft }} className="flex flex-col gap-6 md:gap-8 w-full">
          {leftColumnImages.map((item, idx) => (
            <div
              key={idx}
              onClick={() => handleImageClick(item)}
              data-cursor="view"
              className="relative overflow-hidden border border-brand-border bg-brand-light-bg p-1.5 shadow-sm group cursor-pointer"
            >
              <div className={`w-full ${item.aspect} overflow-hidden`}>
                <img
                  src={item.src}
                  alt={item.caption}
                  className="w-full h-full object-cover filter grayscale contrast-110 brightness-95 group-hover:scale-103 group-hover:grayscale-0 group-hover:brightness-95 transition-all duration-700 ease-out"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6 pointer-events-none z-10">
                <span className="font-sans text-[9px] tracking-[0.25em] uppercase text-brand-gold font-bold mb-1">
                  {item.tag}
                </span>
                <h3 className="font-bebas text-2xl tracking-wide uppercase text-white leading-none">
                  {item.caption}
                </h3>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Center Column (Slides DOWN on scroll) */}
        <motion.div style={{ y: yCenter }} className="flex flex-col gap-6 md:gap-8 w-full">
          {centerColumnImages.map((item, idx) => (
            <div
              key={idx}
              onClick={() => handleImageClick(item)}
              data-cursor="view"
              className="relative overflow-hidden border border-brand-border bg-brand-light-bg p-1.5 shadow-sm group cursor-pointer"
            >
              <div className={`w-full ${item.aspect} overflow-hidden`}>
                <img
                  src={item.src}
                  alt={item.caption}
                  className="w-full h-full object-cover filter grayscale contrast-110 brightness-95 group-hover:scale-103 group-hover:grayscale-0 group-hover:brightness-95 transition-all duration-700 ease-out"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6 pointer-events-none z-10">
                <span className="font-sans text-[9px] tracking-[0.25em] uppercase text-brand-gold font-bold mb-1">
                  {item.tag}
                </span>
                <h3 className="font-bebas text-2xl tracking-wide uppercase text-white leading-none">
                  {item.caption}
                </h3>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Right Column (Slides UP on scroll) */}
        <motion.div style={{ y: yRight }} className="flex flex-col gap-6 md:gap-8 w-full">
          {rightColumnImages.map((item, idx) => (
            <div
              key={idx}
              onClick={() => handleImageClick(item)}
              data-cursor="view"
              className="relative overflow-hidden border border-brand-border bg-brand-light-bg p-1.5 shadow-sm group cursor-pointer"
            >
              <div className={`w-full ${item.aspect} overflow-hidden`}>
                <img
                  src={item.src}
                  alt={item.caption}
                  className="w-full h-full object-cover filter grayscale contrast-110 brightness-95 group-hover:scale-103 group-hover:grayscale-0 group-hover:brightness-95 transition-all duration-700 ease-out"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6 pointer-events-none z-10">
                <span className="font-sans text-[9px] tracking-[0.25em] uppercase text-brand-gold font-bold mb-1">
                  {item.tag}
                </span>
                <h3 className="font-bebas text-2xl tracking-wide uppercase text-white leading-none">
                  {item.caption}
                </h3>
              </div>
            </div>
          ))}
        </motion.div>

      </div>

      {/* Lightbox Modal (overlay remains dark for high contrast) */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-6 md:p-12 select-none cursor-default"
          >
            {/* Modal Header */}
            <div className="flex justify-between items-center text-white border-b border-white/5 pb-4">
              <span className="font-anton text-lg tracking-[0.25em] text-brand-gold">AURA ARCHIVE</span>
              <button
                onClick={() => setLightboxIdx(null)}
                className="text-white hover:text-brand-gold transition-colors p-2 cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X size={24} />
              </button>
            </div>

            {/* Main Image Slider content */}
            <div className="flex items-center justify-between w-full h-[65vh] relative">
              {/* Prev Button */}
              <button
                onClick={handlePrev}
                className="text-white/60 hover:text-brand-gold p-3 hover:bg-white/5 rounded-full transition-all cursor-pointer z-10 hidden md:block"
                aria-label="Previous image"
              >
                <ArrowLeft size={24} />
              </button>

              {/* Central Image Card */}
              <motion.div
                key={lightboxIdx}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="w-full md:w-3/4 h-full flex items-center justify-center relative px-4"
              >
                <img
                  src={images[lightboxIdx].src}
                  alt={images[lightboxIdx].caption}
                  className="max-w-full max-h-full object-contain shadow-2xl border border-white/10"
                />
              </motion.div>

              {/* Next Button */}
              <button
                onClick={handleNext}
                className="text-white/60 hover:text-brand-gold p-3 hover:bg-white/5 rounded-full transition-all cursor-pointer z-10 hidden md:block"
                aria-label="Next image"
              >
                <ArrowRight size={24} />
              </button>
            </div>

            {/* Mobile Touch Navigation */}
            <div className="flex md:hidden justify-center gap-12 items-center text-white my-2">
              <button onClick={handlePrev} className="p-3 border border-white/10 hover:text-brand-gold"><ArrowLeft size={16} /></button>
              <span className="font-bebas text-sm">{lightboxIdx + 1} / {images.length}</span>
              <button onClick={handleNext} className="p-3 border border-white/10 hover:text-brand-gold"><ArrowRight size={16} /></button>
            </div>

            {/* Modal Footer info */}
            <div className="text-center md:text-left flex flex-col md:flex-row justify-between items-center border-t border-white/5 pt-6 text-brand-muted/70 gap-3 md:gap-0">
              <div>
                <h3 className="font-bebas text-2xl tracking-widest text-white leading-none mb-1">
                  {images[lightboxIdx].caption}
                </h3>
                <span className="font-sans text-[10px] tracking-[0.25em] uppercase text-brand-gold font-bold">
                  {images[lightboxIdx].tag}
                </span>
              </div>
              <span className="font-bebas text-lg tracking-widest text-brand-muted/50 hidden md:block">
                IMAGE {lightboxIdx + 1} OF {images.length}
              </span>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
