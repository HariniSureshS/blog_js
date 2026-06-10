"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const links = [
  { href: "/", label: "Home", subtitle: "back to base", emoji: "🏡" },
  { href: "/travel", label: "Off the Map", subtitle: "stories from the road", emoji: "✈️" },
  { href: "/lifestyle", label: "Soil & Studio", subtitle: "my creative messes", emoji: "🎨" },
  { href: "/cooking", label: "Tried & Tasted", subtitle: "recipes & remedies", emoji: "🍳" },
  { href: "/thoughts", label: "Sweat & Soul", subtitle: "fitness, thoughts & books", emoji: "🔥" },
  { href: "/about", label: "The Backpacker", subtitle: "hey, it's me", emoji: "🎒" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>

      {/* Floating bottom-right menu button */}
      <motion.button
        onClick={() => setMenuOpen(true)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 200, damping: 15 }}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 z-50 w-14 h-14 rounded-full bg-dark-green shadow-lg shadow-dark-green/30 flex items-center justify-center group"
        aria-label="Open navigation"
      >
        {/* Bento grid — 4 dots */}
        <div className="grid grid-cols-2 gap-[5px]">
          {[0, 1, 2, 3].map((i) => (
            <motion.span
              key={i}
              className="w-[5px] h-[5px] bg-white rounded-full"
              whileHover={{ scale: 1.4 }}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{
                repeat: Infinity,
                duration: 2,
                delay: i * 0.15,
              }}
            />
          ))}
        </div>
        {/* Glow ring */}
        <motion.div
          className="absolute inset-[-3px] rounded-full border-2 border-orange/40"
          animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.button>

      {/* Slide-in panel */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-dark/40 backdrop-blur-sm z-[60]"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 35 }}
              className="fixed top-0 right-0 bottom-0 w-full sm:w-[420px] bg-dark-green z-[70] overflow-hidden"
            >
              {/* Decorative blobs */}
              <motion.div
                animate={{ x: [0, 20, 0], y: [0, -30, 0], rotate: [0, 180, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-20 -right-16 w-52 h-52 bg-orange/20 blob"
              />
              <motion.div
                animate={{ x: [0, -15, 0], y: [0, 20, 0] }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-20 -left-10 w-40 h-40 bg-orange/10 blob"
              />

              {/* Close */}
              <div className="relative z-10 flex justify-end p-6">
                <motion.button
                  onClick={() => setMenuOpen(false)}
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </motion.button>
              </div>

              {/* Links */}
              <div className="relative z-10 pt-2" style={{ paddingLeft: "2.5rem", paddingRight: "2.5rem" }}>
                <motion.p
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="font-accent text-white/40 text-xl mb-6"
                >
                  where to next?
                </motion.p>

                <div className="space-y-1">
                  {links.map((link, i) => {
                    const isActive = pathname === link.href;
                    return (
                      <motion.div
                        key={link.href}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: 0.12 + i * 0.06,
                          type: "spring",
                          stiffness: 200,
                          damping: 20,
                        }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setMenuOpen(false)}
                          className={`group flex items-center gap-4 py-3 px-4 rounded-xl transition-all duration-200 ${
                            isActive
                              ? "bg-white/12 text-white"
                              : "text-white/65 hover:bg-white/6 hover:text-white"
                          }`}
                        >
                          <span className="text-xl shrink-0">{link.emoji}</span>
                          <div>
                            <span className="font-body text-xl font-extrabold block tracking-tight leading-tight">
                              {link.label}
                            </span>
                            <span className="font-accent text-white/35 text-base leading-tight">
                              {link.subtitle}
                            </span>
                          </div>
                          {isActive && (
                            <motion.div
                              layoutId="menuActive"
                              className="ml-auto w-2 h-2 rounded-full bg-orange shrink-0"
                            />
                          )}
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 }}
                className="absolute bottom-8 left-10 sm:left-14 right-10 z-10"
              >
                <div className="h-px bg-white/10 mb-5" />
                <p className="font-accent text-white/25 text-lg">
                  made with love, happiness & magic ✦
                </p>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
