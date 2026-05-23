import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import Magnetic from "./Magnetic";

const menuItems = [
  { label: "INDEX", href: "#hero", index: "01" },
  { label: "SECTORS", href: "#categories", index: "02" },
  { label: "BLUEPRINTS", href: "#featured", index: "03" },
  { label: "LOCATIONS", href: "#locations", index: "04" },
  { label: "MANIFESTO", href: "#about", index: "05" },
  { label: "CAPABILITIES", href: "#services", index: "06" },
  { label: "GALLERY", href: "#gallery", index: "07" },
  { label: "INQUIRIES", href: "#contact", index: "08" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    setScrolled(latest > 50);

    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        variants={{
          visible: { y: 0, opacity: 1 },
          hidden: { y: -100, opacity: 0 },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.45, ease: [0.85, 0, 0.15, 1] }}
        className={`fixed top-0 left-0 w-full z-45 transition-all duration-500 ${
          scrolled
            ? "glass-card py-4 border-b border-brand-border"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-[90%] mx-auto flex justify-between items-center">
          {/* Logo with Index Coordinate */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, "#hero")}
            className="flex items-baseline gap-1 group select-none"
          >
            <span className="font-sans text-[9px] tracking-[0.2em] text-brand-text/45 font-bold">
              [00]
            </span>
            <span className="font-anton text-2xl tracking-[0.2em] text-brand-text group-hover:text-brand-gold transition-colors duration-300">
              AURA
            </span>
          </a>

          {/* Swiss Index navigation */}
          <div className="hidden lg:flex items-center gap-6 relative">
            {menuItems.map((item, idx) => (
              <div
                key={idx}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="relative py-2"
              >
                <Magnetic range={20}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className={`font-sans text-[10px] uppercase tracking-[0.2em] font-semibold transition-colors duration-300 flex relative z-10 px-2 items-center gap-1 ${
                      hoveredIdx === idx
                        ? "text-brand-text"
                        : "text-brand-text/50 hover:text-brand-text"
                    }`}
                  >
                    <span className="text-[8px] text-brand-gold font-bold">
                      ({item.index})
                    </span>
                    <span>{item.label}</span>
                  </a>
                </Magnetic>

                {/* Sliding Underline */}
                {hoveredIdx === idx && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-0 w-full h-px bg-brand-text"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Action CTA */}
          <div className="hidden lg:flex items-center">
            <Magnetic range={30}>
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, "#contact")}
                className="px-6 py-2 bg-brand-text text-brand-bg hover:bg-brand-gold hover:text-brand-text rounded-none font-sans text-[9px] uppercase tracking-widest font-bold border border-brand-text hover:border-brand-gold transition-all duration-400 flex items-center gap-2 group cursor-pointer"
              >
                REQUEST INVITE
                <ArrowUpRight
                  size={12}
                  className="transform transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </Magnetic>
          </div>

          {/* Mobile Hamburguer */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden text-brand-text hover:text-brand-gold transition-colors p-2 cursor-pointer"
            aria-label="Toggle Menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </motion.nav>

      {/* Screen Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.85, ease: [0.85, 0, 0.15, 1] }}
            className="fixed inset-0 z-50 bg-brand-bg text-brand-text flex flex-col justify-between p-8 md:p-16 select-none border-b border-brand-border"
          >
            <div className="flex justify-between items-center border-b border-brand-border pb-6">
              <span className="font-anton text-2xl tracking-[0.2em] text-brand-text">
                AURA
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-brand-text hover:text-brand-gold transition-colors p-2 cursor-pointer"
                aria-label="Close Menu"
              >
                <X size={22} />
              </button>
            </div>

            {/* Links */}
            <div className="flex flex-col gap-3 my-auto">
              {menuItems.map((item, idx) => (
                <div key={idx} className="overflow-hidden">
                  <motion.a
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.04,
                      ease: [0.215, 0.61, 0.355, 1],
                    }}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className="font-bebas text-4xl md:text-6xl block tracking-widest hover:text-brand-gold transition-colors uppercase leading-none"
                  >
                    <span className="text-xs text-brand-gold font-sans mr-2">
                      ({item.index})
                    </span>
                    <span>{item.label}</span>
                  </motion.a>
                </div>
              ))}
            </div>

            {/* Footer inside mobile menu */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-t border-brand-border pt-8">
              <div>
                <p className="text-[9px] uppercase tracking-[0.3em] text-brand-text/45 mb-2 font-semibold">
                  DIRECT DISPATCH
                </p>
                <a
                  href="mailto:info@auraevents.com"
                  className="font-sans text-xs hover:text-brand-gold transition-colors font-medium"
                >
                  info@auraevents.com
                </a>
              </div>
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, "#contact")}
                className="w-full md:w-auto px-8 py-4 bg-brand-text text-brand-bg text-center font-sans text-xs uppercase tracking-widest font-bold hover:bg-brand-gold hover:text-brand-text transition-colors border border-brand-text hover:border-brand-gold"
              >
                REQUEST COLLABORATION
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
