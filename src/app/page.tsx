"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import AnimatedSection from "@/components/AnimatedSection";

const rotatingWords = [
  "Avocado",
  "Sunsets",
  "Open Roads",
  "Sunrises",
  "Good Coffee",
  "New Places",
  "Slow Mornings",
  "Warm Bread",
  "Ocean Breeze",
  "Starry Nights",
];

const categories = [
  {
    title: "Travel",
    description: "Adventures across the globe",
    href: "/travel",
    emoji: "✈️",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&q=80",
    gradient: "from-orange/80 to-amber/60",
  },
  {
    title: "Soil & Studio",
    description: "My creative messes",
    href: "/lifestyle",
    emoji: "🎨",
    image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&q=80",
    gradient: "from-amber/80 to-gold/60",
  },
  {
    title: "Tried & Tasted",
    description: "Recipes & remedies",
    href: "/cooking",
    emoji: "🍳",
    image: "https://images.unsplash.com/photo-1546549032-9571cd6b27df?w=600&q=80",
    gradient: "from-orange-light/80 to-orange/60",
  },
  {
    title: "Sweat & Soul",
    description: "Fitness, thoughts & books",
    href: "/thoughts",
    emoji: "🔥",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80",
    gradient: "from-gold/70 to-amber/50",
  },
];


export default function Home() {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-orange/20 via-amber/10 to-gold/5">
        {/* Brighter, bolder blobs */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-20 -right-20 w-96 h-96 bg-orange/35 blob"
          />
          <motion.div
            animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/3 -left-32 w-80 h-80 bg-amber/40 blob"
          />
          <motion.div
            animate={{ x: [0, 15, 0], y: [0, 25, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-10 right-1/4 w-72 h-72 bg-orange-light/35 blob"
          />
          <motion.div
            animate={{ x: [0, -25, 0], y: [0, -15, 0] }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-1/4 left-1/3 w-60 h-60 bg-gold/30 blob"
          />
        </div>

        <div className="relative max-w-4xl mx-auto px-6 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
            style={{ textAlign: "center" }}
          >
            <span className="inline-block px-5 py-2 bg-orange/15 text-orange rounded-full font-accent text-2xl mb-6">
              flavors, flights & feelings ✦
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="font-body text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.2] tracking-tight w-full"
            style={{ textAlign: "center" }}
          >
            Love &{" "}
            <AnimatePresence mode="wait">
              <motion.span
                key={rotatingWords[wordIndex]}
                initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
                transition={{ duration: 0.5 }}
                className="gradient-text inline-block"
              >{rotatingWords[wordIndex]}</motion.span>
            </AnimatePresence>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="font-accent text-dark/40 text-4xl md:text-5xl mt-4 w-full"
            style={{ textAlign: "center" }}
          >
            eat well, travel far, love always
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg md:text-xl text-dark/55 leading-relaxed mt-8 w-full"
            style={{ textAlign: "center" }}
          >
            Travel stories, lifestyle musings, kitchen experiments, and the
            unfiltered thoughts in between. This is my corner of the internet
            where everything is real.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap justify-center gap-8 pt-10"
          >
            <Link
              href="/travel"
              className="group text-amber font-bold text-lg hover:text-orange transition-all duration-300"
            >
              Start Exploring <span className="inline-block group-hover:translate-x-1 transition-transform duration-300">&rarr;</span>
            </Link>
            <span className="text-dark/15">|</span>
            <Link
              href="/about"
              className="group text-amber font-bold text-lg hover:text-orange transition-all duration-300"
            >
              About Me <span className="inline-block group-hover:translate-x-1 transition-transform duration-300">&rarr;</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Category Cards */}
      <section className="py-24 relative overflow-hidden">
        {/* Decorative background elements */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          style={{ position: "absolute", top: "-10%", right: "-5%", width: "400px", height: "400px", border: "1px solid rgba(231,111,81,0.06)", borderRadius: "50%" }}
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          style={{ position: "absolute", bottom: "-5%", left: "-3%", width: "300px", height: "300px", border: "1px solid rgba(244,162,97,0.06)", borderRadius: "50%" }}
        />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          style={{ position: "absolute", top: "20%", left: "10%", width: "150px", height: "150px", border: "1px solid rgba(255,186,8,0.05)", borderRadius: "50%" }}
        />
        {/* Floating dots */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -20, 0],
              opacity: [0.15, 0.4, 0.15],
            }}
            transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5, ease: "easeInOut" }}
            style={{
              position: "absolute",
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: "var(--orange)",
              left: `${15 + i * 14}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
          />
        ))}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: "center", width: "100%" }}
        >
          <h2 className="font-body text-4xl md:text-5xl font-extrabold" style={{ textAlign: "center" }}>
            What I <span className="gradient-text">Write</span> About
          </h2>
          {/* Hand-drawn underline */}
          <motion.svg
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            width="150" height="12" viewBox="0 0 150 12"
            style={{ margin: "0.75rem auto 0", display: "block" }}
          >
            <motion.path
              d="M5 8 C35 2, 75 12, 110 5 C125 3, 135 7, 145 6"
              fill="none"
              stroke="var(--orange)"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
              style={{ opacity: 0.3 }}
            />
          </motion.svg>
          <p className="font-accent text-dark/40 text-2xl mt-4" style={{ textAlign: "center" }}>
            four corners of my life, each with its own flavor
          </p>
        </motion.div>
        <div style={{ height: "3rem" }} />
        <div className="flex justify-center px-6 relative">
        {/* Glow behind cards */}
        <motion.div
          animate={{ scale: [1, 1.05, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "500px", height: "400px", background: "radial-gradient(ellipse, var(--orange), transparent 70%)", opacity: 0.15, filter: "blur(60px)", pointerEvents: "none", zIndex: 0 }}
        />
        <div className="grid grid-cols-2 gap-3 w-full" style={{ maxWidth: "720px" }}>
          {categories.map((cat, i) => {
            const offsets = [
              { rotate: -2, x: 12, y: 0 },
              { rotate: 1.5, x: -10, y: 12 },
              { rotate: 1, x: 14, y: -10 },
              { rotate: -1.5, x: -12, y: 6 },
            ];
            const offset = offsets[i];
            return (
            <AnimatedSection key={cat.title} delay={i * 0.12}>
              <Link href={cat.href} className="group block">
                <motion.div
                  initial={{ rotate: offset.rotate }}
                  whileHover={{ y: -12, scale: 1.06, rotate: 0, zIndex: 20 }}
                  transition={{ type: "spring", stiffness: 200, damping: 16 }}
                  className="relative rounded-2xl overflow-hidden cursor-pointer"
                  style={{ height: "230px", marginLeft: `${offset.x}px`, marginTop: `${offset.y}px`, boxShadow: "0 8px 30px rgba(0,0,0,0.12)" }}
                >
                  {/* Background image with zoom */}
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${cat.image})` }}
                  />
                  {/* Dark gradient from bottom */}
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)" }} />
                  {/* Vignette */}
                  <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.15) 100%)" }} />
                  {/* Shimmer effect on hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                    style={{ background: "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.08) 45%, rgba(255,255,255,0.12) 50%, rgba(255,255,255,0.08) 55%, transparent 60%)", backgroundSize: "200% 100%", animation: "shimmer 1.5s ease-in-out" }}
                  />
                  {/* Orange glow border on hover */}
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ boxShadow: "inset 0 0 0 2px rgba(231,111,81,0.4)" }} />
                  {/* Big faded number */}
                  <div className="absolute font-body font-extrabold text-white/[0.06] select-none" style={{ fontSize: "8rem", lineHeight: 1, top: "0.5rem", right: "1rem" }}>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col justify-end" style={{ padding: "1.5rem 1.75rem", textShadow: "0 2px 8px rgba(0,0,0,0.4)" }}>
                    <span className="group-hover:scale-125 transition-transform duration-300 inline-block" style={{ fontSize: "2rem", marginBottom: "0.5rem", width: "fit-content", transformOrigin: "bottom left" }}>
                      {cat.emoji}
                    </span>
                    <h3 className="font-body text-2xl font-extrabold text-white leading-tight">
                      {cat.title}
                    </h3>
                    <p className="text-white/50 text-sm mt-1.5 group-hover:text-white/70 transition-colors duration-300">
                      {cat.description}
                    </p>
                    <div className="flex items-center gap-2 mt-3 overflow-hidden">
                      <span className="text-white/0 group-hover:text-white/70 text-sm font-semibold transition-all duration-500 -translate-x-4 group-hover:translate-x-0">Explore</span>
                      <span className="text-white/0 group-hover:text-white/70 text-sm transition-all duration-500 -translate-x-4 group-hover:translate-x-0 delay-75">&rarr;</span>
                    </div>
                  </div>
                </motion.div>
              </Link>
            </AnimatedSection>
            );
          })}
        </div>
        </div>
      </section>

    </div>
  );
}
