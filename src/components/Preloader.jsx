import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader({ onComplete }) {
  const [count, setCount] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const duration = 1600; // 1.6s compilation duration
    const intervalTime = 16;
    const steps = duration / intervalTime;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = Math.min(Math.round((step / steps) * 100), 100);
      setCount(progress);

      if (progress >= 100) {
        clearInterval(timer);
        setTimeout(() => {
          setIsLoaded(true);
        }, 300); // short pause at 100%
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!isLoaded && (
        <div className="fixed inset-0 z-99999 flex select-none overflow-hidden font-sans">
          
          {/* Left Split Panel */}
          <motion.div
            initial={{ x: 0 }}
            exit={{ 
              x: "-100%", 
              transition: { duration: 1.1, ease: [0.85, 0, 0.15, 1] } 
            }}
            className="w-1/2 h-full bg-[#F7F4EE] border-r border-brand-border flex flex-col justify-between p-8 md:p-16 text-[#111111]"
          >
            {/* Top index */}
            <div className="text-[10px] tracking-[0.35em] text-brand-text/40 font-bold uppercase self-start">
              AURA PLATFORM
            </div>

            {/* Left Brand Letters */}
            <div className="flex justify-end w-full pr-1.5 md:pr-3">
              <span className="font-anton text-[18vw] md:text-[14vw] leading-none text-brand-text font-black tracking-widest uppercase">
                AU
              </span>
            </div>

            {/* Bottom info */}
            <div className="text-[9px] tracking-[0.2em] text-brand-text/40 font-light uppercase self-start leading-relaxed max-w-xs hidden md:block">
              CREATING SENSORY ENVIRONMENTS & SPATIAL EVENT BLUEPRINTS.
            </div>
          </motion.div>

          {/* Right Split Panel */}
          <motion.div
            initial={{ x: 0 }}
            exit={{ 
              x: "100%", 
              transition: { duration: 1.1, ease: [0.85, 0, 0.15, 1] } 
            }}
            className="w-1/2 h-full bg-[#F7F4EE] flex flex-col justify-between p-8 md:p-16 text-[#111111]"
          >
            {/* Top metadata */}
            <div className="text-[10px] tracking-[0.35em] text-brand-text/40 font-bold uppercase self-end">
              ISSUE 01 / CULTURE
            </div>

            {/* Right Brand Letters */}
            <div className="flex justify-start w-full pl-1.5 md:pl-3">
              <span className="font-anton text-[18vw] md:text-[14vw] leading-none text-brand-text font-black tracking-widest uppercase">
                RA
              </span>
            </div>

            {/* Bottom Counter & Bar */}
            <div className="flex flex-col items-end w-full">
              <div className="font-anton text-2xl md:text-3xl text-brand-gold font-extrabold leading-none mb-2">
                {String(count).padStart(3, "0")}
              </div>
              <div className="w-24 md:w-32 h-[1px] bg-brand-border relative overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: count / 100 }}
                  transition={{ duration: 0.1 }}
                  className="absolute inset-y-0 left-0 w-full bg-brand-gold origin-left"
                />
              </div>
            </div>
          </motion.div>

        </div>
      )}
    </AnimatePresence>
  );
}
