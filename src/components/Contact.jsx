import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, Phone, MessageSquare } from "lucide-react";
import Magnetic from "./Magnetic";

const CustomWhatsAppIcon = ({ size = 24, ...props }) => (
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
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    eventType: "Weddings",
    budget: "$50K - $100K",
    date: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const eventTypes = [
    "Weddings",
    "Music Events",
    "Corporate Events",
    "Festivals",
    "Private Parties",
    "Luxury Celebrations",
  ];

  const budgetScales = [
    "$25K - $50K",
    "$50K - $100K",
    "$100K - $250K",
    "$250K+",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simple Validation
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.date) newErrors.date = "Event date is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // WhatsApp redirection string formatting
    const messageText = `Hello Aura Event Management,\n\nI would like to book an event. Here are my details:\n\n• Name: ${formData.name}\n• Phone: ${formData.phone}\n• Event Type: ${formData.eventType}\n• Budget Scale: ${formData.budget}\n• Date: ${formData.date}\n• Message: ${formData.message || "N/A"}\n\nThank you.`;
    
    const encodedMessage = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/917561089681?text=${encodedMessage}`;
    
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section
      id="contact"
      className="relative bg-brand-light-bg py-24 md:py-36 px-[5%] select-none border-b border-brand-border overflow-hidden"
    >
      {/* High-Contrast Floating WhatsApp shortcut */}
      <div className="fixed bottom-8 right-8 z-40">
        <Magnetic range={35}>
          <a
            href="https://wa.me/917561089681?text=Hello%20Aura%20Event%20Management%2C%20I%27d%20like%20to%20inquire%20about%20your%20services."
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="flex items-center justify-center w-14 h-14 bg-brand-text text-[#F7F4EE] rounded-full shadow-2xl hover:bg-brand-gold hover:text-[#111111] transition-all duration-300 relative group cursor-pointer"
          >
            {/* Pulsing outline */}
            <span className="absolute inset-0 rounded-full border border-brand-text/45 animate-ping scale-110 pointer-events-none" />
            <CustomWhatsAppIcon size={22} className="relative z-10" />
            
            <span className="absolute -top-10 right-0 bg-brand-text text-[#F7F4EE] text-[9px] tracking-widest uppercase font-bold px-3 py-1 scale-0 group-hover:scale-100 transition-transform duration-200 origin-bottom-right pointer-events-none whitespace-nowrap border border-white/5">
              WhatsApp Concierge
            </span>
          </a>
        </Magnetic>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-start relative z-10">
        
        {/* Left Side */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center gap-4 text-xs font-semibold tracking-[0.4em] text-brand-gold uppercase mb-2">
              <span>09 / BOOKING CONCIERGE</span>
              <span className="w-12 h-px bg-brand-gold" />
            </div>
            <h2 className="font-anton text-[8vw] md:text-[5vw] leading-none uppercase text-brand-text font-extrabold mb-8">
              SECURE THE DATE
            </h2>
            <p className="font-sans text-xs md:text-sm tracking-wider text-brand-muted/60 leading-relaxed font-light mb-8 max-w-sm">
              Translate your creative concepts into a physical spatial reality. Please complete the registration questionnaire below, and our executive director will contact you within 24 hours.
            </p>
          </div>

          <div className="flex flex-col gap-4 border-t border-brand-border pt-8 mt-4">
            <div className="flex items-center gap-3">
              <div className="p-2 border border-brand-border text-brand-gold bg-brand-bg">
                <Phone size={14} />
              </div>
              <span className="font-sans text-xs tracking-wider text-brand-text font-semibold">
                +91 75610 89681
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 border border-brand-border text-brand-gold bg-brand-bg">
                <MessageSquare size={14} />
              </div>
              <span className="font-sans text-xs tracking-wider text-brand-text font-semibold">
                info@auraevents.com
              </span>
            </div>
          </div>
        </div>

        {/* Right Side Inputs */}
        <div className="lg:col-span-7 w-full">
          <form onSubmit={handleSubmit} className="flex flex-col gap-8 w-full">
            
            {/* Input Name */}
            <div className="flex flex-col relative w-full">
              <label htmlFor="name" className="font-sans text-[10px] tracking-[0.25em] text-brand-text uppercase font-semibold mb-1">
                Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="YOUR NAME"
                className="w-full bg-transparent border-b border-brand-border focus:border-brand-gold pb-3 font-sans text-sm tracking-wider text-brand-text outline-none transition-colors placeholder:text-brand-muted/25 uppercase"
              />
              {errors.name && (
                <span className="text-[10px] tracking-wide text-red-500 font-medium mt-1">
                  {errors.name}
                </span>
              )}
            </div>

            {/* Input Phone */}
            <div className="flex flex-col relative w-full">
              <label htmlFor="phone" className="font-sans text-[10px] tracking-[0.25em] text-brand-text uppercase font-semibold mb-1">
                Phone Number *
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="YOUR PHONE NUMBER"
                className="w-full bg-transparent border-b border-brand-border focus:border-brand-gold pb-3 font-sans text-sm tracking-wider text-brand-text outline-none transition-colors placeholder:text-brand-muted/25 uppercase"
              />
              {errors.phone && (
                <span className="text-[10px] tracking-wide text-red-500 font-medium mt-1">
                  {errors.phone}
                </span>
              )}
            </div>

            {/* Selector Grid: Type, Budget, Date */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Type Select */}
              <div className="flex flex-col w-full">
                <label htmlFor="eventType" className="font-sans text-[10px] tracking-[0.25em] text-brand-text uppercase font-semibold mb-1">
                  Event Type
                </label>
                <select
                  id="eventType"
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-brand-border focus:border-brand-gold pb-3 font-sans text-sm tracking-wider text-brand-text outline-none transition-colors cursor-pointer uppercase appearance-none"
                >
                  {eventTypes.map((type, idx) => (
                    <option key={idx} value={type} className="bg-brand-bg text-brand-text text-xs py-2 uppercase">
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Budget Select */}
              <div className="flex flex-col w-full">
                <label htmlFor="budget" className="font-sans text-[10px] tracking-[0.25em] text-brand-text uppercase font-semibold mb-1">
                  Budget Scale
                </label>
                <select
                  id="budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-brand-border focus:border-brand-gold pb-3 font-sans text-sm tracking-wider text-brand-text outline-none transition-colors cursor-pointer uppercase appearance-none"
                >
                  {budgetScales.map((scale, idx) => (
                    <option key={idx} value={scale} className="bg-brand-bg text-brand-text text-xs py-2 uppercase">
                      {scale}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date Input */}
              <div className="flex flex-col w-full">
                <label htmlFor="date" className="font-sans text-[10px] tracking-[0.25em] text-brand-text uppercase font-semibold mb-1">
                  Event Date *
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-brand-border focus:border-brand-gold pb-3 font-sans text-sm tracking-wider text-brand-text outline-none transition-colors cursor-pointer text-brand-text"
                />
                {errors.date && (
                  <span className="text-[10px] tracking-wide text-red-500 font-medium mt-1">
                    {errors.date}
                  </span>
                )}
              </div>
            </div>

            {/* Input Message */}
            <div className="flex flex-col relative w-full">
              <label htmlFor="message" className="font-sans text-[10px] tracking-[0.25em] text-brand-text uppercase font-semibold mb-1">
                Tell Us About Your Vision
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="YOUR VISION CONCEPT, EXPECTED GUESTS, DESIGN PREFERENCES..."
                rows={4}
                className="w-full bg-transparent border-b border-brand-border focus:border-brand-gold pb-3 font-sans text-sm tracking-wider text-brand-text outline-none transition-colors placeholder:text-brand-muted/25 resize-none uppercase"
              />
            </div>

            {/* Submit button */}
            <div className="mt-4">
              <Magnetic range={30}>
                <button
                  type="submit"
                  className="px-10 py-5 bg-brand-text text-brand-bg hover:bg-brand-gold hover:text-brand-dark transition-all duration-300 font-sans text-xs uppercase tracking-widest font-bold flex items-center gap-3 cursor-pointer group border border-brand-text hover:border-brand-gold shadow-md"
                >
                  <span>REQUEST INVITATION</span>
                  <Send size={12} className="transform transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </Magnetic>
            </div>

          </form>
        </div>

      </div>
    </section>
  );
}
