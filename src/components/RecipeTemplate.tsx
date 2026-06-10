"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { Post } from "@/data/posts";

export default function RecipeTemplate({ post }: { post: Post }) {
  const data = post.recipeData;
  if (!data) return null;

  const stats = [
    data.prepTime && { label: "Prep", value: data.prepTime, icon: "🔪" },
    data.cookTime2 && { label: "Cook", value: data.cookTime2, icon: "🔥" },
    data.servings && { label: "Serves", value: data.servings, icon: "🍽" },
    data.difficulty2 && { label: "Level", value: data.difficulty2, icon: "📊" },
  ].filter(Boolean) as { label: string; value: string; icon: string }[];

  return (
    <div className="min-h-screen w-full bg-cream">

      {/* Warm header */}
      <div style={{ background: "linear-gradient(180deg, var(--warm-white) 0%, var(--cream) 100%)", paddingBottom: "2rem" }}>
        <div style={{ maxWidth: "720px", marginLeft: "auto", marginRight: "auto", padding: "3.5rem 2rem 0", textAlign: "center" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center justify-center gap-3 flex-wrap" style={{ marginBottom: "1.5rem" }}>
              <Link href="/cooking" className="text-orange font-semibold text-sm hover:underline">Tried & Tasted</Link>
              <span className="text-dark/20">·</span>
              <span className="text-dark/45 text-sm">{post.category}</span>
              <span className="text-dark/20">·</span>
              <span className="text-dark/45 text-sm">{post.date}</span>
            </div>

            <h1 className="font-body text-4xl sm:text-5xl font-extrabold text-dark leading-[1.15] tracking-tight">
              {post.title}
            </h1>

            <p className="font-accent text-dark/40 text-xl" style={{ marginTop: "1rem" }}>
              {post.excerpt}
            </p>

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap justify-center gap-2" style={{ marginTop: "1.25rem" }}>
                {post.tags.map((tag) => (
                  <span key={tag} style={{ padding: "0.3rem 0.9rem", background: "rgba(231,111,81,0.08)", color: "var(--orange)", borderRadius: "2rem", fontSize: "13px" }} className="font-semibold">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
        </div>

        {/* Hero image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{ maxWidth: "680px", marginLeft: "auto", marginRight: "auto", padding: "2rem 2rem 0" }}
        >
          <div className="group" style={{ borderRadius: "1rem", overflow: "hidden", position: "relative" }}>
            <div
              className="w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ aspectRatio: "16/10", backgroundImage: `url(${post.image})` }}
            />
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.1) 100%)", pointerEvents: "none" }} />
          </div>
        </motion.div>
      </div>

      {/* Stats bar */}
      {stats.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{ maxWidth: "680px", marginLeft: "auto", marginRight: "auto", padding: "0 2rem" }}
        >
          <div style={{ background: "white", borderRadius: "1rem", padding: "1rem 0", marginTop: "-1.5rem", position: "relative", zIndex: 2, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
            <div className="flex items-center justify-around">
              {stats.map((stat, i) => (
                <div key={i} style={{ textAlign: "center" }}>
                  <span style={{ fontSize: "1.25rem" }}>{stat.icon}</span>
                  <p className="font-body font-bold text-dark" style={{ fontSize: "15px", marginTop: "0.25rem" }}>{stat.value}</p>
                  <p className="text-dark/30" style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.08em" }}>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Main content — two column on desktop */}
      <div style={{ maxWidth: "800px", marginLeft: "auto", marginRight: "auto", padding: "3rem 2rem 0" }}>

        {/* Story */}
        {data.story && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ maxWidth: "640px", marginLeft: "auto", marginRight: "auto", marginBottom: "3rem" }}
          >
            {data.story.split("\n\n").map((p, i) => (
              <p key={i} className={`leading-[1.9] ${i === 0 ? "text-dark/60 text-xl first-letter:text-5xl first-letter:font-extrabold first-letter:text-orange first-letter:float-left first-letter:mr-3 first-letter:mt-1" : "text-dark/55 text-lg"}`} style={{ marginBottom: "1.25rem" }}>
                {p}
              </p>
            ))}
          </motion.div>
        )}

        {/* Recipe card — ingredients + steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ background: "white", borderRadius: "1.5rem", overflow: "hidden", boxShadow: "0 2px 16px rgba(0,0,0,0.05)" }}
        >
          {/* Ingredients */}
          <div style={{ padding: "2.5rem 2.5rem 2rem", borderBottom: "1px solid rgba(0,0,0,0.04)" }}>
            <div className="flex items-center gap-3" style={{ marginBottom: "1.5rem" }}>
              <span style={{ fontSize: "1.5rem" }}>🧾</span>
              <h2 className="font-body text-2xl font-extrabold text-dark">Ingredients</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
              {data.ingredients.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.03 }}
                  className="flex items-start gap-3"
                  style={{ padding: "0.5rem 0" }}
                >
                  <span className="text-orange" style={{ marginTop: "0.15rem", fontSize: "0.5rem" }}>●</span>
                  <span className="text-dark/60" style={{ fontSize: "16px" }}>{item}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Steps */}
          <div style={{ padding: "2rem 2.5rem 2.5rem" }}>
            <div className="flex items-center gap-3" style={{ marginBottom: "1.5rem" }}>
              <span style={{ fontSize: "1.5rem" }}>👩‍🍳</span>
              <h2 className="font-body text-2xl font-extrabold text-dark">Method</h2>
            </div>
            <div className="flex flex-col gap-4">
              {data.steps.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="flex gap-4 items-start"
                >
                  <div style={{ width: "2rem", height: "2rem", borderRadius: "50%", background: "linear-gradient(135deg, var(--orange), var(--amber))", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: "13px", flexShrink: 0 }}>
                    {i + 1}
                  </div>
                  <p className="text-dark/60 text-base leading-[1.8]" style={{ paddingTop: "0.25rem" }}>{step}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Tips */}
        {data.tips && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ marginTop: "2.5rem", padding: "2rem 2.5rem", background: "rgba(231,111,81,0.04)", borderRadius: "1.25rem", borderLeft: "3px solid var(--orange)" }}
          >
            <div className="flex items-center gap-2" style={{ marginBottom: "1rem" }}>
              <span style={{ fontSize: "1.25rem" }}>💡</span>
              <h3 className="font-body text-lg font-extrabold text-dark">Tips</h3>
            </div>
            {data.tips.split("\n\n").map((p, i) => (
              <p key={i} className="text-dark/55 text-base leading-[1.8]" style={{ marginBottom: "0.75rem" }}>
                {p}
              </p>
            ))}
          </motion.div>
        )}

        {/* Gallery — Plated & Pretty */}
        {data.gallery && data.gallery.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ marginTop: "3.5rem", maxWidth: "600px", marginLeft: "auto", marginRight: "auto" }}
          >
            {/* Decorative divider */}
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
              <div style={{ flex: 1, height: "1px", background: "linear-gradient(to right, transparent, var(--orange), transparent)", opacity: 0.2 }} />
              <h3 className="font-accent text-2xl" style={{ whiteSpace: "nowrap" }}>
                <span className="gradient-text">plated & pretty</span>
              </h3>
              <div style={{ flex: 1, height: "1px", background: "linear-gradient(to left, transparent, var(--orange), transparent)", opacity: 0.2 }} />
            </div>

            {/* All photos — scattered scrapbook style */}
            <div className="flex justify-center flex-wrap gap-6" style={{ padding: "0.5rem 0" }}>
              {data.gallery.map((item, i) => {
                const url = typeof item === "string" ? item : item.url;
                const caption = typeof item === "string" ? "" : item.caption;
                const rotations = [-3, 2.5, -1.5, 3, -2, 1];
                const yOffsets = [0, 12, -8, 15, -5, 10];
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30, rotate: rotations[i % rotations.length] }}
                    whileInView={{ opacity: 1, y: yOffsets[i % yOffsets.length], rotate: rotations[i % rotations.length] }}
                    whileHover={{ rotate: 0, scale: 1.1, y: -8, zIndex: 20 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="cursor-pointer"
                    style={{ width: "180px", position: "relative" }}
                  >
                    {/* Tape strip */}
                    <div style={{ position: "absolute", top: "-8px", left: "50%", transform: `translateX(-50%) rotate(${i % 2 === 0 ? 5 : -5}deg)`, width: "55px", height: "16px", background: "rgba(231,111,81,0.15)", borderRadius: "2px", zIndex: 2 }} />
                    {/* Card */}
                    <div style={{ background: "white", padding: "0.5rem 0.5rem 0", borderRadius: "3px", boxShadow: "0 4px 16px rgba(0,0,0,0.1)", border: "1px solid rgba(0,0,0,0.03)" }}>
                      <div
                        className="w-full bg-cover bg-center"
                        style={{ aspectRatio: "4/3", backgroundImage: `url(${url})`, borderRadius: "2px" }}
                      />
                      {caption ? (
                        <p className="font-accent text-dark/35 text-center" style={{ padding: "0.5rem 0.3rem 0.4rem", fontSize: "14px" }}>
                          {caption}
                        </p>
                      ) : (
                        <div style={{ height: "0.5rem" }} />
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Back link */}
        <div style={{ padding: "4rem 0 2rem", borderTop: "1px solid rgba(26,26,46,0.06)", marginTop: "3rem" }}>
          <Link href="/cooking" className="text-orange font-semibold hover:underline text-sm">
            &larr; Back to Tried & Tasted
          </Link>
        </div>
      </div>

      <div style={{ height: "80px" }} />
    </div>
  );
}
