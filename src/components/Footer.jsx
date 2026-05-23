import React from "react";
import { ArrowUpRight } from "lucide-react";
import Magnetic from "./Magnetic";

export default function Footer() {
  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative bg-[#000000] text-brand-bg pt-24 pb-12 px-[5%] select-none overflow-hidden border-t border-white/5">
      {/* Giant CTA */}
      <div className="border-b border-white/10 pb-16 md:pb-24">
        <a
          href="#featured"
          onClick={(e) => handleScrollTo(e, "#featured")}
          className="group block w-full relative"
        >
          <div className="overflow-hidden">
            <h2 className="font-anton text-[8vw] md:text-[6vw] leading-none uppercase text-[#FFFFFF] group-hover:text-brand-gold transition-colors duration-500 tracking-wider flex flex-wrap items-center gap-x-4">
              <span>FIND AN</span>
              <span className="text-stroke-white group-hover:text-stroke-white transition-all duration-500">EVENT</span>
              <span className="inline-block transform transition-transform duration-500 group-hover:translate-x-4 group-hover:-translate-y-4 text-brand-gold">
                →
              </span>
            </h2>
          </div>
        </a>
      </div>

      {/* Grid Links Directory */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 py-16 text-[#B9B9B9] font-sans relative z-10">
        
        {/* Brand details */}
        <div className="lg:col-span-4 flex flex-col justify-between">
          <div>
            <h3 className="font-anton text-2xl tracking-[0.25em] text-white mb-4">AURA</h3>
            <p className="text-xs max-w-xs leading-relaxed font-light text-[#B9B9B9]/60">
              A luxury editorial event planning and discovery agency crafting bespoke cultural spaces worldwide.
            </p>
          </div>
          <span className="text-[10px] tracking-widest text-[#B9B9B9]/30 mt-8 block">
            © 2026 AURA EVENT PLATFORM. ALL RIGHTS RESERVED.
          </span>
        </div>

        {/* Directory Links */}
        <div className="lg:col-span-3">
          <h4 className="font-bebas text-lg tracking-widest text-brand-gold uppercase mb-6 font-bold">Directory</h4>
          <ul className="flex flex-col gap-3 text-xs uppercase tracking-[0.15em] font-semibold text-[#B9B9B9]/70">
            {["Home", "Categories", "Featured", "About", "Services", "Gallery"].map((link, idx) => (
              <li key={idx}>
                <a
                  href={`#${link.toLowerCase()}`}
                  onClick={(e) => handleScrollTo(e, `#${link.toLowerCase()}`)}
                  className="hover:text-white transition-colors block py-0.5"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Connect Links */}
        <div className="lg:col-span-3">
          <h4 className="font-bebas text-lg tracking-widest text-brand-gold uppercase mb-6 font-bold">Connect</h4>
          <ul className="flex flex-col gap-3 text-xs uppercase tracking-[0.15em] font-semibold text-[#B9B9B9]/70">
            <li>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors flex items-center gap-1 group"
              >
                <span>Instagram</span>
                <ArrowUpRight size={10} className="transform transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/917561089681"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors flex items-center gap-1 group"
              >
                <span>WhatsApp</span>
                <ArrowUpRight size={10} className="transform transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </li>
            <li>
              <a
                href="mailto:info@auraevents.com"
                className="hover:text-white transition-colors flex items-center gap-1 group"
              >
                <span>Email Us</span>
                <ArrowUpRight size={10} className="transform transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </li>
          </ul>
        </div>

        {/* Locations */}
        <div className="lg:col-span-2">
          <h4 className="font-bebas text-lg tracking-widest text-brand-gold uppercase mb-6 font-bold">Locations</h4>
          <ul className="flex flex-col gap-2.5 text-xs font-semibold text-[#B9B9B9]/80 tracking-[0.15em]">
            <li className="text-white uppercase">KOCHI</li>
            <li className="text-white uppercase">BANGALORE</li>
            <li className="text-white uppercase">CHENNAI</li>
            <li className="text-white uppercase">MUMBAI</li>
          </ul>
        </div>

      </div>

      {/* Credits */}
      <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-[9px] tracking-[0.35em] text-[#B9B9B9]/35 uppercase gap-4">
        <span>TERMS & CONDITIONS • PRIVACY PLAN</span>
        <span>EXPERIENCE DIRECTORS OF AURA LAB / EST. 2018</span>
      </div>
    </footer>
  );
}
