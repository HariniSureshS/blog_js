"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";

interface Props {
  title: string;
  subtitle: string;
  emoji: string;
  gradient: string;
  layout?: "minimal" | "wave" | "magnetic";
}

export default function PageHero({
  title,
  subtitle,
  emoji,
  gradient,
  layout = "minimal",
}: Props) {
  if (layout === "wave") {
    return <WaveHero title={title} subtitle={subtitle} emoji={emoji} gradient={gradient} />;
  }

  if (layout === "magnetic") {
    return <MagneticHero title={title} subtitle={subtitle} emoji={emoji} gradient={gradient} />;
  }

  // --- Minimal ---
  return (
    <section className="bg-cream" style={{ paddingTop: "2.5rem", paddingBottom: "5rem" }}>
      <div className="flex flex-col items-center px-6">
        <Link href="/" className="text-dark/30 text-sm hover:text-orange transition-colors" style={{ marginBottom: "1.5rem" }}>
          &larr; Home
        </Link>
        <motion.span
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="text-6xl mb-4 pt-4 block text-center w-full leading-none"
          style={{ lineHeight: 1.4 }}
        >
          {emoji}
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-body text-5xl md:text-7xl font-extrabold gradient-text tracking-tight text-center"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-accent text-dark/40 text-2xl mt-3 text-center"
        >
          {subtitle}
        </motion.p>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 96 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="h-1 mt-8 rounded-full gradient-bg"
        />
      </div>
    </section>
  );
}

// --- Layout: Wave ---
// Each letter of the title bounces in with a wave, emoji spins in, floating particles
function WaveHero({
  title,
  subtitle,
  emoji,
  gradient,
}: {
  title: string;
  subtitle: string;
  emoji: string;
  gradient: string;
}) {
  const letters = title.split("");
  const particles = Array.from({ length: 12 }, (_, i) => i);

  return (
    <section className={`relative pt-32 pb-14 overflow-hidden bg-gradient-to-br ${gradient}`}>
      {/* Floating particles */}
      {particles.map((i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-white/20"
          style={{
            left: `${8 + (i * 7.5) % 90}%`,
            top: `${15 + (i * 13) % 70}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, i % 2 === 0 ? 15 : -15, 0],
            opacity: [0.2, 0.6, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 3 + (i % 3),
            repeat: Infinity,
            delay: i * 0.3,
            ease: "easeInOut",
          }}
        />
      ))}

      <div className="relative max-w-7xl mx-auto px-6 text-center text-white">
        {/* Emoji spins in */}
        <motion.span
          initial={{ opacity: 0, rotate: -180, scale: 0 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 150, damping: 12 }}
          className="text-6xl block mb-6"
        >
          {emoji}
        </motion.span>

        {/* Wave text — each letter staggers */}
        <h1 className="font-body text-5xl md:text-7xl font-extrabold tracking-tight flex flex-wrap justify-center">
          {letters.map((letter, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 50, rotateX: -90 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{
                delay: 0.3 + i * 0.04,
                type: "spring",
                stiffness: 200,
                damping: 15,
              }}
              className={letter === " " ? "mr-3" : ""}
            >
              {letter === " " ? "\u00A0" : letter}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 + letters.length * 0.04 }}
          className="font-accent text-white/70 text-2xl mt-5 max-w-xl mx-auto text-center"
        >
          {subtitle}
        </motion.p>

        {/* Animated underline that draws itself */}
        <motion.svg
          className="mx-auto mt-8"
          width="120"
          height="12"
          viewBox="0 0 120 12"
        >
          <motion.path
            d="M2 8 C30 2, 60 12, 90 4 C100 2, 110 6, 118 5"
            fill="none"
            stroke="rgba(255,255,255,0.5)"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, delay: 0.5 + letters.length * 0.04, ease: "easeOut" }}
          />
        </motion.svg>
      </div>
    </section>
  );
}

// --- Layout: Magnetic ---
// Elements follow your mouse cursor, parallax depth effect
function MagneticHero({
  title,
  subtitle,
  emoji,
  gradient,
}: {
  title: string;
  subtitle: string;
  emoji: string;
  gradient: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for the parallax
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  // Different depth layers
  const emojiX = useTransform(springX, [-300, 300], [-25, 25]);
  const emojiY = useTransform(springY, [-300, 300], [-25, 25]);
  const titleX = useTransform(springX, [-300, 300], [-10, 10]);
  const titleY = useTransform(springY, [-300, 300], [-8, 8]);
  const blob1X = useTransform(springX, [-300, 300], [30, -30]);
  const blob1Y = useTransform(springY, [-300, 300], [20, -20]);
  const blob2X = useTransform(springX, [-300, 300], [-20, 20]);
  const blob2Y = useTransform(springY, [-300, 300], [-25, 25]);

  const [hasMounted, setHasMounted] = useState(false);
  useEffect(() => {
    setHasMounted(true);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${gradient} pt-32 pb-14 cursor-default`}
    >
      {/* Magnetic blobs */}
      <motion.div
        style={hasMounted ? { x: blob1X, y: blob1Y } : {}}
        className="absolute top-12 right-16 w-56 h-56 bg-white/10 blob"
      />
      <motion.div
        style={hasMounted ? { x: blob2X, y: blob2Y } : {}}
        className="absolute bottom-8 left-12 w-44 h-44 bg-white/10 blob"
      />
      <motion.div
        style={hasMounted ? { x: blob1Y, y: blob2X } : {}}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-white/5 blob"
      />

      <div className="relative text-center text-white z-10">
        {/* Emoji follows mouse with depth */}
        <motion.span
          style={hasMounted ? { x: emojiX, y: emojiY } : {}}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 12 }}
          className="text-5xl block mb-4"
        >
          {emoji}
        </motion.span>

        {/* Title follows mouse subtly */}
        <motion.h1
          style={hasMounted ? { x: titleX, y: titleY } : {}}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-body text-4xl md:text-5xl font-extrabold tracking-tight"
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-accent text-white/70 text-2xl mt-4 max-w-xl mx-auto"
        >
          {subtitle}
        </motion.p>

      </div>
    </section>
  );
}
