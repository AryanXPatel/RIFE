"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { trustStats, clientLogos } from "@/lib/products";

// SVG Logo components for major clients
const LogoPlaceholder = ({ name, shortName }: { name: string; shortName: string }) => (
  <div className="h-12 px-6 flex items-center justify-center">
    <div className="flex items-center gap-2 text-text-muted/60 hover:text-text-muted transition-colors whitespace-nowrap">
      <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-500">
        {shortName.charAt(0)}
      </div>
      <span className="text-sm font-medium tracking-wide">{name}</span>
    </div>
  </div>
);

export function TrustSection() {
  const [visible, setVisible] = useState(false);
  const [countersStarted, setCountersStarted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          setTimeout(() => setCountersStarted(true), 300);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="light-section py-24 md:py-32"
    >
      <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
        {/* Stats Bar */}
        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-24 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {trustStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={countersStarted ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="text-center"
            >
              <div className="text-4xl md:text-6xl font-[family-name:var(--font-display)] text-text-main mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-text-muted uppercase tracking-widest">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Client Logos */}
        <div
          className={`mb-24 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "200ms" }}
        >
          <p className="text-sm text-text-muted text-center uppercase tracking-widest mb-12">
            Trusted by Fortune 500 & India&apos;s leading institutions
          </p>

          {/* Logo Grid for Desktop */}
          <div className="hidden md:grid grid-cols-4 lg:grid-cols-6 gap-8 items-center justify-items-center mb-8">
            {clientLogos.slice(0, 12).map((logo, index) => (
              <motion.div
                key={logo.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={visible ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.3 + index * 0.05, duration: 0.4 }}
                className="grayscale hover:grayscale-0 transition-all duration-300"
              >
                <div className="px-4 py-3 rounded-lg border border-transparent hover:border-border-subtle hover:bg-white/50 transition-all">
                  <span className="text-lg font-semibold text-text-muted/70 hover:text-text-main transition-colors">
                    {logo.name}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Logo Marquee for Mobile */}
          <div className="relative overflow-hidden md:hidden">
            {/* Fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-bg-light to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-bg-light to-transparent z-10" />

            {/* Scrolling logos */}
            <div className="flex animate-marquee">
              {[...clientLogos, ...clientLogos].map((logo, index) => (
                <LogoPlaceholder key={index} name={logo.name} shortName={logo.shortName} />
              ))}
            </div>
          </div>
        </div>

        {/* Certifications Bar */}
        <div
          className={`flex flex-wrap justify-center gap-4 mb-24 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "300ms" }}
        >
          {["ISO 9001:2015", "CE Certified", "BIS Approved", "Made in India"].map((cert, index) => (
            <motion.span
              key={cert}
              initial={{ opacity: 0, y: 10 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + index * 0.1, duration: 0.4 }}
              className="px-5 py-2.5 bg-white border border-border-subtle rounded-full text-sm text-text-muted font-medium shadow-sm"
            >
              {cert}
            </motion.span>
          ))}
        </div>

        {/* The RIFE Story */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "400ms" }}
        >
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100"
          >
            <Image
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
              alt="RIFE India - Modern Workspace Solutions"
              fill
              className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

            {/* Overlay Badge */}
            <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-lg">
              <span className="text-sm font-semibold text-text-main">Since 2001</span>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            <p className="text-sm text-gold font-medium tracking-widest uppercase mb-4">
              Our Story
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-text-main mb-6">
              Two Decades of
              <br />
              Precision Engineering
            </h2>
            <p className="text-lg text-text-muted leading-relaxed mb-6">
              From a small workshop in Delhi to powering India&apos;s leading
              hospitals and enterprises. Two decades of precision engineering,
              one mission: make movement invisible.
            </p>
            <p className="text-text-muted leading-relaxed mb-8">
              Today, RIFE India stands at the intersection of traditional
              craftsmanship and cutting-edge technology. Our products grace the
              corridors of premier hospitals, the boardrooms of Fortune 500
              companies, and the lobbies of luxury hotels across the nation.
            </p>

            {/* Key Metrics */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-border-subtle">
              <div>
                <div className="text-2xl font-[family-name:var(--font-display)] text-gold mb-1">647+</div>
                <div className="text-xs text-text-muted uppercase tracking-wider">Products</div>
              </div>
              <div>
                <div className="text-2xl font-[family-name:var(--font-display)] text-gold mb-1">9</div>
                <div className="text-xs text-text-muted uppercase tracking-wider">Categories</div>
              </div>
              <div>
                <div className="text-2xl font-[family-name:var(--font-display)] text-gold mb-1">2</div>
                <div className="text-xs text-text-muted uppercase tracking-wider">Countries</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
