import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [cursorType, setCursorType] = useState("default"); // default, hover, view, drag
  const [hidden, setHidden] = useState(true);

  // Coordinates
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth Spring configurations
  const springConfig = { damping: 45, stiffness: 450, mass: 0.35 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (hidden) setHidden(false);
    };

    const handleMouseLeave = () => {
      setHidden(true);
    };

    const handleMouseEnter = () => {
      setHidden(false);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;

      const viewElement = target.closest("[data-cursor='view']");
      const dragElement = target.closest("[data-cursor='drag']");

      const isInteractive =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest("[role='button']") ||
        target.classList.contains("interactive");

      if (viewElement) {
        setCursorType("view");
      } else if (dragElement) {
        setCursorType("drag");
      } else if (isInteractive) {
        setCursorType("hover");
      } else {
        setCursorType("default");
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    window.addEventListener("mouseover", handleMouseOver);

    // Hide if mobile
    const touchQuery = window.matchMedia("(pointer: coarse)");
    if (touchQuery.matches) {
      setHidden(true);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY, hidden]);

  if (hidden) return null;

  // Render cursor style variants based on type (Light Theme styles with accent #D4A95F)
  const variants = {
    default: {
      width: 32,
      height: 32,
      backgroundColor: "rgba(17, 17, 17, 0)",
      borderColor: "rgba(17, 17, 17, 0.25)",
      borderWidth: 1,
    },
    hover: {
      width: 48,
      height: 48,
      backgroundColor: "rgba(212, 169, 95, 0.15)",
      borderColor: "#111111",
      borderWidth: 1,
    },
    view: {
      width: 80,
      height: 80,
      backgroundColor: "#111111",
      borderColor: "#111111",
      borderWidth: 0,
    },
    drag: {
      width: 80,
      height: 80,
      backgroundColor: "#D4A95F",
      borderColor: "#D4A95F",
      borderWidth: 0,
    },
  };

  return (
    <>
      {/* Outer Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-9999 hidden md:flex items-center justify-center border text-brand-light-bg font-sans font-bold text-[10px] tracking-[0.2em] uppercase select-none overflow-hidden"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={cursorType}
        variants={variants}
        transition={{ type: "spring", stiffness: 220, damping: 25, mass: 0.1 }}
      >
        {cursorType === "view" && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-white font-black tracking-widest font-sans"
          >
            VIEW
          </motion.span>
        )}
        {cursorType === "drag" && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-brand-text font-black tracking-widest font-sans"
          >
            DRAG
          </motion.span>
        )}
      </motion.div>

      {/* Inner Dot (only for default style) */}
      {cursorType === "default" && (
        <motion.div
          className="fixed top-0 left-0 w-1.5 h-1.5 bg-brand-text rounded-full pointer-events-none z-9999 hidden md:block"
          style={{
            x: cursorX,
            y: cursorY,
            translateX: "-50%",
            translateY: "-50%",
          }}
        />
      )}
    </>
  );
}
