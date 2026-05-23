import React from "react";
import { motion } from "framer-motion";
import { 
  Sparkles, 
  Layers, 
  Tv, 
  Volume2, 
  Compass, 
  Mic2, 
  Award 
} from "lucide-react";

const services = [
  {
    num: "01",
    title: "Wedding Planning",
    icon: Sparkles,
    desc: "Exquisite aesthetics, curation of premium venues, couture styling, and absolute guest luxury curation.",
    colSpan: "lg:col-span-1",
  },
  {
    num: "02",
    title: "Event Coordination",
    icon: Layers,
    desc: "Flawless logistic deployment, multi-vendor synchronization, timing masterplans, and event execution.",
    colSpan: "lg:col-span-1",
  },
  {
    num: "03",
    title: "Stage Design",
    icon: Tv,
    desc: "Sculptural set architecture, custom runway builds, and interactive projection-mapped environments.",
    colSpan: "lg:col-span-1",
  },
  {
    num: "04",
    title: "Sound & Lighting",
    icon: Volume2,
    desc: "Concert-grade acoustics, bespoke ambient light design, and sync-coded atmospheric lasers.",
    colSpan: "lg:col-span-1",
  },
  {
    num: "05",
    title: "Destination Events",
    icon: Compass,
    desc: "Global venue scouting, local custom compliance, VIP accommodation, and multi-day travel curations.",
    colSpan: "lg:col-span-1",
  },
  {
    num: "06",
    title: "Artist Management",
    icon: Mic2,
    desc: "Booking global headliners, travel logistics, hospitality rider fulfillment, and sound checks.",
    colSpan: "lg:col-span-1",
  },
  {
    num: "07",
    title: "Brand Activations",
    icon: Award,
    desc: "Theatrical installations, PR galas, interactive spatial product paths, and high-fashion retail press launches designed to capture global culture.",
    colSpan: "lg:col-span-3",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative bg-brand-light-bg py-24 md:py-36 px-[5%] select-none border-b border-brand-border overflow-hidden"
    >
      {/* Background Grid Lines */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20 flex justify-between px-[5%]">
        <div className="w-px h-full bg-brand-border" />
        <div className="w-px h-full bg-brand-border hidden md:block" />
        <div className="w-px h-full bg-brand-border" />
      </div>

      {/* Header Info */}
      <div className="flex flex-col mb-20 md:mb-28 relative z-10">
        <div className="flex items-center gap-4 text-xs font-semibold tracking-[0.4em] text-brand-gold uppercase mb-2">
          <span>06 / SPECIALIST CAPABILITIES</span>
          <span className="w-12 h-px bg-brand-gold" />
        </div>
        <h2 className="font-anton text-[8vw] md:text-[5vw] leading-none uppercase text-brand-text font-extrabold">
          OUR SERVICES
        </h2>
      </div>

      {/* Grid Outlined brutalist cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        {services.map((svc, idx) => {
          const Icon = svc.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{ duration: 0.8, delay: idx * 0.05, ease: [0.215, 0.61, 0.355, 1] }}
              whileHover={{ y: -6 }}
              className={`group bg-brand-bg/50 border border-brand-border p-8 md:p-10 flex flex-col justify-between hover:border-brand-gold hover:bg-brand-secondary-bg/45 transition-all duration-500 rounded-none ${svc.colSpan}`}
            >
              {/* Card Header details */}
              <div className="flex justify-between items-start mb-12">
                <span className="font-bebas text-lg text-brand-gold tracking-widest font-semibold">
                  {svc.num}
                </span>
                <div className="p-3 border border-brand-border group-hover:border-brand-gold/30 group-hover:bg-brand-gold/15 text-brand-text group-hover:text-brand-gold transition-all duration-500 rounded-none">
                  <Icon size={18} className="transform transition-transform duration-500 group-hover:rotate-12" />
                </div>
              </div>

              {/* Card Footer details */}
              <div>
                <h3 className="font-bebas text-2xl md:text-3xl tracking-wider text-brand-text group-hover:text-brand-gold transition-colors duration-500 uppercase mb-4 leading-none">
                  {svc.title}
                </h3>
                <p className="font-sans text-xs md:text-sm text-brand-muted/60 leading-relaxed font-light transition-colors duration-500">
                  {svc.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
