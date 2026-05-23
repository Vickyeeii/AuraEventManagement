import React, { useState, useEffect } from "react";
import Lenis from "lenis";
import { Analytics } from "@vercel/analytics/react";
import CustomCursor from "./components/CustomCursor";
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import FeaturedEvents from "./components/FeaturedEvents";
import Locations from "./components/Locations";
import About from "./components/About";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Stats from "./components/Stats";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [loading, setLoading] = useState(true);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    if (loading) return;

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // smooth exponential ease
      wheelMultiplier: 1.1,
      touchMultiplier: 1.5,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [loading]);

  // Disable scroll while preloader is active
  useEffect(() => {
    if (loading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [loading]);

  return (
    <>
      {/* High-End preloader */}
      <Preloader onComplete={() => setLoading(false)} />
      
      {/* Vercel Web Analytics */}
      <Analytics />

      <div className="relative min-h-screen bg-brand-bg text-brand-text overflow-x-hidden font-sans">
        {/* Film Grain Overlay */}
        <div className="noise-bg" />

        {/* Interactive Custom Cursor */}
        <CustomCursor />

        {/* Global Navbar */}
        <Navbar />

        {/* Cinematic Hero */}
        <Hero />

        {/* Category Listing Rows */}
        <Categories />

        {/* Asymmetrical Grid: Featured Projects */}
        <FeaturedEvents />

        {/* Bold Locations block section */}
        <Locations />

        {/* Horizontal Editorial Marquee Banner */}
        <div className="bg-brand-gold py-6 md:py-8 overflow-hidden border-y border-brand-border select-none">
          <div className="animate-marquee whitespace-nowrap flex text-brand-text text-4xl md:text-6xl font-anton tracking-wider uppercase leading-none">
            <span>
              AURA EVENT PLATFORM • BESPOKE PRODUCTION • SWISS MINIMAL DESIGN • HAUTE COUTURE EXPERIENCES • WORLDWIDE DISPATCH • ART DIRECTION •&nbsp;
            </span>
            <span>
              AURA EVENT PLATFORM • BESPOKE PRODUCTION • SWISS MINIMAL DESIGN • HAUTE COUTURE EXPERIENCES • WORLDWIDE DISPATCH • ART DIRECTION •&nbsp;
            </span>
          </div>
        </div>

        {/* Philosophy / About Section */}
        <About />

        {/* Capabilities Grid */}
        <Services />

        {/* Masonry Journal Grid */}
        <Gallery />

        {/* Reverse Horizontal Marquee Banner */}
        <div className="bg-brand-dark py-6 md:py-8 overflow-hidden border-y border-white/10 select-none">
          <div className="animate-marquee-reverse whitespace-nowrap flex text-brand-bg text-4xl md:text-6xl font-bebas tracking-widest uppercase leading-none">
            <span>
              CURATING EMOTIONS • CRAFTING MONUMENTS • SCULPTING LIGHT • GLOBAL LOGISTICS • LUXURY BESPOKE • ELEVATED EXPERIENCES •&nbsp;
            </span>
            <span>
              CURATING EMOTIONS • CRAFTING MONUMENTS • SCULPTING LIGHT • GLOBAL LOGISTICS • LUXURY BESPOKE • ELEVATED EXPERIENCES •&nbsp;
            </span>
          </div>
        </div>

        {/* Testimonial Quote Slider */}
        <Testimonials />

        {/* Stats Showcase counters */}
        <Stats />

        {/* Contact and Form */}
        <Contact />

        {/* Footer Grid */}
        <Footer />
      </div>
    </>
  );
}

export default App;
