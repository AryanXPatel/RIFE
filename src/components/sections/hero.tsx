"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

export function HeroSection() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.4, 0.25, 1] as const,
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.6,
        ease: [0.25, 0.4, 0.25, 1] as const,
      },
    }),
  };

  const headline1 = "Orchestrating";
  const headline2 = "Movement.";

  return (
    <section className="relative h-screen w-full flex items-end justify-start overflow-hidden dark-section">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        {/* Hero Background Image */}
        <Image
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80"
          alt="Modern workspace"
          fill
          priority
          className="object-cover"
          style={{ objectPosition: "center 40%" }}
        />

        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/95 via-[#0A0A0A]/80 to-[#0A0A0A]/60" />

        {/* Bottom gradient for content area */}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/90 to-transparent" />

        {/* Animated ambient light effects */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 80% 50% at 20% 40%, rgba(201, 168, 108, 0.15) 0%, transparent 50%),
              radial-gradient(ellipse 60% 40% at 80% 60%, rgba(201, 168, 108, 0.1) 0%, transparent 50%)
            `,
          }}
        />

        {/* Grain overlay for cinematic texture */}
        <div className="grain-overlay absolute inset-0" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1800px] mx-auto px-6 lg:px-12 pb-24 md:pb-32">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={loaded ? "visible" : "hidden"}
        >
          {/* Headline with letter animation */}
          <h1 className="font-[family-name:var(--font-display)] font-medium tracking-tight text-white leading-[0.95] mb-8">
            <span className="block overflow-hidden">
              {headline1.split("").map((letter, i) => (
                <motion.span
                  key={i}
                  custom={i}
                  variants={letterVariants}
                  initial="hidden"
                  animate={loaded ? "visible" : "hidden"}
                  className="inline-block"
                  style={{ display: letter === " " ? "inline" : "inline-block" }}
                >
                  {letter}
                </motion.span>
              ))}
            </span>
            <span className="block text-white/40 overflow-hidden">
              {headline2.split("").map((letter, i) => (
                <motion.span
                  key={i}
                  custom={i + headline1.length}
                  variants={letterVariants}
                  initial="hidden"
                  animate={loaded ? "visible" : "hidden"}
                  className="inline-block"
                  style={{ display: letter === " " ? "inline" : "inline-block" }}
                >
                  {letter}
                </motion.span>
              ))}
            </span>
          </h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-white/60 font-light max-w-xl leading-relaxed mb-4"
          >
            Precision infrastructure for healthcare, enterprise, and beyond.
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="text-sm text-gold font-medium tracking-wide mb-12"
          >
            Since 2001
          </motion.p>

          {/* CTAs with magnetic hover effect */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
            <motion.a
              href="#solutions"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-3 bg-gold text-[#0A0A0A] px-8 py-4 rounded-full font-semibold text-sm hover:bg-gold-hover transition-colors duration-300"
            >
              Explore Solutions
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-3 bg-transparent border border-white/20 text-white px-8 py-4 rounded-full font-semibold text-sm hover:bg-white/5 hover:border-white/40 transition-all duration-300"
            >
              Get Quote
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <a
          href="#solutions"
          className="flex flex-col items-center gap-2 text-white/40 hover:text-white/60 transition-colors"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="size-5" />
          </motion.div>
        </a>
      </motion.div>

      {/* Decorative corner accents */}
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: 128 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute top-1/4 right-12 w-px bg-gradient-to-b from-transparent via-gold/30 to-transparent hidden lg:block"
      />
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: 128 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-1/4 left-12 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent hidden lg:block"
      />
    </section>
  );
}
