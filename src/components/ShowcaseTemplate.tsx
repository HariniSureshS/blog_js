"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import type { Post } from "@/data/posts";

function ImageCarousel({ images }: { images: string[] }) {
  const [current, setCurrent] = useState(0);

  return (
    <div style={{ position: "relative", borderRadius: "1.25rem", overflow: "hidden", boxShadow: "0 8px 30px rgba(0,0,0,0.1)" }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.35 }}
          className="w-full bg-cover bg-center"
          style={{ aspectRatio: "3/2", backgroundImage: `url(${images[current]})` }}
        />
      </AnimatePresence>

      {images.length > 1 && (
        <>
          <button
            onClick={() => setCurrent((c) => (c - 1 + images.length) % images.length)}
            style={{ position: "absolute", left: "0.75rem", top: "50%", transform: "translateY(-50%)", width: "2.5rem", height: "2.5rem", borderRadius: "50%", background: "rgba(255,255,255,0.85)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem", color: "var(--dark)", boxShadow: "0 2px 8px rgba(0,0,0,0.15)" }}
          >
            &lsaquo;
          </button>
          <button
            onClick={() => setCurrent((c) => (c + 1) % images.length)}
            style={{ position: "absolute", right: "0.75rem", top: "50%", transform: "translateY(-50%)", width: "2.5rem", height: "2.5rem", borderRadius: "50%", background: "rgba(255,255,255,0.85)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem", color: "var(--dark)", boxShadow: "0 2px 8px rgba(0,0,0,0.15)" }}
          >
            &rsaquo;
          </button>

          <div style={{ position: "absolute", bottom: "0.75rem", left: "50%", transform: "translateX(-50%)", display: "flex", gap: "0.4rem" }}>
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                style={{ width: i === current ? "1.5rem" : "0.5rem", height: "0.5rem", borderRadius: "1rem", background: i === current ? "var(--orange)" : "rgba(255,255,255,0.6)", border: "none", cursor: "pointer", transition: "all 0.3s" }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function ShowcaseTemplate({ post }: { post: Post }) {
  const data = post.showcaseData;
  if (!data) return null;

  return (
    <div className="min-h-screen w-full bg-cream">
      <div style={{ maxWidth: "1100px", marginLeft: "auto", marginRight: "auto", padding: "3.5rem 2rem 0" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: "center" }}
        >
          <Link href="/lifestyle" className="text-orange font-semibold text-sm hover:underline">Soil & Studio</Link>
          <h1 className="font-body text-4xl sm:text-5xl font-extrabold leading-[1.15] tracking-tight gradient-text" style={{ marginTop: "1.5rem" }}>
            {post.title}
          </h1>
          <p className="font-accent text-dark/40 text-xl" style={{ marginTop: "1rem" }}>
            {post.excerpt}
          </p>
        </motion.div>

        {data.intro && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-dark/55 text-lg leading-[1.9]"
            style={{ marginTop: "2.5rem", maxWidth: "640px", marginLeft: "auto", marginRight: "auto", textAlign: "center" }}
          >
            {data.intro}
          </motion.p>
        )}

        <div style={{ marginTop: "3.5rem" }}>
          {data.items.map((item, i) => {
            const isEven = i % 2 === 0;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="flex flex-col md:flex-row items-center gap-10"
                style={{ marginBottom: "4rem" }}
              >
                <div className={`w-full md:w-[65%] ${isEven ? "md:order-1" : "md:order-2"}`}>
                  <ImageCarousel images={item.images} />
                </div>

                <div className={`w-full md:w-[35%] ${isEven ? "md:order-2" : "md:order-1"}`}>
                  <h3 className="font-body text-2xl font-extrabold text-dark" style={{ marginBottom: "0.75rem" }}>
                    {item.name}
                  </h3>
                  <div className="text-dark/55 text-base leading-[1.8]">
                    {item.description.split("\n\n").map((p, j) => (
                      <p key={j} style={{ marginBottom: "0.75rem" }}>{p}</p>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div style={{ padding: "2rem 0", borderTop: "1px solid rgba(26,26,46,0.06)", marginTop: "1rem" }}>
          <Link href="/lifestyle" className="text-orange font-semibold hover:underline text-sm">
            &larr; Back to Soil & Studio
          </Link>
        </div>
      </div>

      <div style={{ height: "80px" }} />
    </div>
  );
}
