import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  {
    target: 500,
    suffix: "+",
    label: "Events Curated",
    desc: "Bespoke high-end event designs across 12 countries.",
  },
  {
    target: 50,
    suffix: "K+",
    label: "Global Guests",
    desc: "Delivering exceptional hospitality to discerning patrons.",
  },
  {
    target: 120,
    suffix: "+",
    label: "Luxury Clients",
    desc: "Collaborating with high-society patrons and fashion brands.",
  },
  {
    target: 8,
    suffix: "+",
    label: "Years Experience",
    desc: "Pioneering creative agency aesthetics since 2018.",
  },
];

function CountUp({ target, duration = 1.6 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = target;
    const totalFrames = Math.round(duration * 60);
    let frame = 0;

    const counter = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const easeOutQuad = progress * (2 - progress);
      
      const currentCount = Math.round(easeOutQuad * end);
      setCount(currentCount);

      if (frame >= totalFrames) {
        setCount(end);
        clearInterval(counter);
      }
    }, 1000 / 60);

    return () => clearInterval(counter);
  }, [isInView, target, duration]);

  return <span ref={ref}>{count}</span>;
}

export default function Stats() {
  return (
    <section
      id="stats"
      className="relative bg-brand-bg py-24 md:py-36 px-[5%] select-none border-b border-brand-border overflow-hidden"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-5%" }}
            transition={{ duration: 0.6, delay: idx * 0.08, ease: "easeOut" }}
            className="flex flex-col border-t border-brand-border pt-8"
          >
            {/* Number */}
            <div className="font-anton text-[14vw] md:text-[6vw] leading-none text-brand-text flex items-baseline select-none font-extrabold">
              <CountUp target={stat.target} />
              <span className="text-brand-gold text-[9vw] md:text-[3.5vw] ml-0.5 font-sans font-black">
                {stat.suffix}
              </span>
            </div>

            {/* Label */}
            <h3 className="font-bebas text-xl md:text-2xl tracking-[0.1em] text-brand-gold uppercase mt-4 mb-2 font-bold">
              {stat.label}
            </h3>

            {/* Description */}
            <p className="font-sans text-xs text-brand-muted/50 leading-relaxed font-light max-w-xs">
              {stat.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
