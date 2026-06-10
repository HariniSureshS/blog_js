"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { Post } from "@/data/posts";

export default function StudioTemplate({ post }: { post: Post }) {
  const data = post.studioData;
  if (!data) return null;

  return (
    <div className="bg-cream min-h-screen w-full">

      {/* Artistic background image — watercolor texture */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${data.backgroundImage || post.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.35,
        }} />
        {/* Warm cream overlay to blend with theme */}
        <div style={{ position: "absolute", inset: 0, background: "var(--cream)", opacity: 0.15 }} />
      </div>

      <div style={{ position: "relative", zIndex: 1 }}>

        {/* Header */}
        <div style={{ maxWidth: "680px", marginLeft: "auto", marginRight: "auto", padding: "3rem 2rem 1.5rem", textAlign: "center" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center justify-center gap-3 flex-wrap" style={{ marginBottom: "1.5rem" }}>
              <Link href="/lifestyle" className="text-orange font-semibold text-sm hover:underline">Soil & Studio</Link>
              <span className="text-dark/20">·</span>
              <span className="text-dark/45 text-sm">{post.category}</span>
              <span className="text-dark/20">·</span>
              <span className="text-dark/45 text-sm">{post.date}</span>
            </div>

            <h1 className="font-body text-4xl sm:text-5xl font-extrabold text-dark leading-[1.15] tracking-tight">
              {post.title}
            </h1>

            {/* Hand-drawn underline */}
            <motion.svg
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              width="120" height="12" viewBox="0 0 120 12"
              style={{ margin: "1rem auto 0", display: "block" }}
            >
              <motion.path
                d="M2 8 C30 2, 60 12, 90 4 C100 2, 110 6, 118 5"
                fill="none"
                stroke="var(--orange)"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
                style={{ opacity: 0.4 }}
              />
            </motion.svg>

            <p className="font-accent text-dark/40 text-xl" style={{ marginTop: "1rem" }}>
              {post.excerpt}
            </p>
          </motion.div>
        </div>

        {/* Hero image — big, vibrant */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ maxWidth: "800px", marginLeft: "auto", marginRight: "auto", padding: "0 2rem" }}
        >
          <div className="group" style={{ borderRadius: "1rem", overflow: "hidden", position: "relative" }}>
            <div
              className="w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ aspectRatio: "16/10", backgroundImage: `url(${post.image})` }}
            />
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.1) 100%)", pointerEvents: "none" }} />
          </div>
        </motion.div>

        {/* Paint stroke divider */}
        <div style={{ maxWidth: "200px", margin: "2.5rem auto 0", height: "4px", background: "linear-gradient(90deg, transparent, var(--orange), var(--amber), var(--gold), transparent)", borderRadius: "2px", opacity: 0.3 }} />

        {/* The Story */}
        {data.story && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ maxWidth: "620px", marginLeft: "auto", marginRight: "auto", padding: "3rem 2rem 0" }}
          >
            {data.story.split("\n\n").map((p, i) => (
              <p
                key={i}
                className={`leading-[1.9] ${i === 0 ? "text-dark/60 text-xl first-letter:text-5xl first-letter:font-extrabold first-letter:text-orange first-letter:float-left first-letter:mr-3 first-letter:mt-1" : "text-dark/55 text-lg"}`}
                style={{ marginBottom: "1.5rem" }}
              >
                {p}
              </p>
            ))}
          </motion.div>
        )}

        {/* Wavy divider */}
        <div style={{ maxWidth: "620px", marginLeft: "auto", marginRight: "auto", padding: "1rem 2rem 0", overflow: "hidden" }}>
          <svg width="100%" height="20" viewBox="0 0 600 20" preserveAspectRatio="none" style={{ opacity: 0.15 }}>
            <path d="M0 10 Q75 0, 150 10 Q225 20, 300 10 Q375 0, 450 10 Q525 20, 600 10" fill="none" stroke="var(--orange)" strokeWidth="2" />
          </svg>
        </div>

        {/* The Messy Middle — process photos */}
        {data.process && data.process.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ maxWidth: "900px", marginLeft: "auto", marginRight: "auto", padding: "3rem 2rem 0" }}
          >
            <h2 className="font-accent text-2xl" style={{ textAlign: "center", marginBottom: "2rem" }}>
              <span className="gradient-text">the messy middle</span>
            </h2>
            <div className="flex gap-4 overflow-x-auto pb-4" style={{ scrollSnapType: "x mandatory" }}>
              {data.process.map((item, i) => {
                const url = typeof item === "string" ? item : item.url;
                const caption = typeof item === "string" ? "" : item.caption;
                const rotations = [-2, 1.5, -1, 2, -1.5];
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20, rotate: rotations[i % rotations.length] }}
                    whileInView={{ opacity: 1, y: 0, rotate: rotations[i % rotations.length] }}
                    whileHover={{ rotate: 0, scale: 1.05 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="bg-white shadow-md hover:shadow-xl transition-shadow duration-300"
                    style={{ flexShrink: 0, width: "260px", padding: "0.75rem 0.75rem 0", borderRadius: "4px", scrollSnapAlign: "center" }}
                  >
                    <div
                      className="w-full bg-cover bg-center"
                      style={{ aspectRatio: "4/3", backgroundImage: `url(${url})`, borderRadius: "2px" }}
                    />
                    {caption && (
                      <p className="font-accent text-dark/35 text-center" style={{ padding: "0.6rem 0.5rem 0.5rem", fontSize: "15px" }}>
                        {caption}
                      </p>
                    )}
                    {!caption && <div style={{ height: "0.75rem" }} />}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Supply Run — tags/chips */}
        {data.supplies && data.supplies.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ maxWidth: "620px", marginLeft: "auto", marginRight: "auto", padding: "3rem 2rem 0", textAlign: "center" }}
          >
            <h2 className="font-accent text-2xl" style={{ marginBottom: "1.5rem" }}>
              <span className="gradient-text">supply run</span>
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              {data.supplies.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                >
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block font-body font-semibold text-sm hover:scale-105 hover:shadow-lg transition-all duration-200"
                      style={{ padding: "0.7rem 1.5rem", background: "linear-gradient(135deg, var(--orange), var(--amber))", borderRadius: "2rem", color: "white", boxShadow: "0 2px 8px rgba(231,111,81,0.2)" }}
                    >
                      {item.name} ↗
                    </a>
                  ) : (
                    <span
                      className="inline-block font-body font-medium text-sm"
                      style={{ padding: "0.7rem 1.5rem", background: "white", borderRadius: "2rem", color: "var(--dark)", opacity: 0.55, boxShadow: "0 1px 4px rgba(0,0,0,0.04)", border: "1px solid rgba(0,0,0,0.04)" }}
                    >
                      {item.name}
                    </span>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Gallery — masonry-ish */}
        {data.gallery && data.gallery.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ maxWidth: "900px", marginLeft: "auto", marginRight: "auto", padding: "3.5rem 2rem 0" }}
          >
            <h2 className="font-accent text-2xl" style={{ textAlign: "center", marginBottom: "2rem" }}>
              <span className="gradient-text">the full picture</span>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {data.gallery.map((item, i) => {
                const url = typeof item === "string" ? item : item.url;
                const caption = typeof item === "string" ? "" : item.caption;
                const spans = [
                  { gridRow: "span 1", aspectRatio: "4/3" },
                  { gridRow: "span 1", aspectRatio: "3/4" },
                  { gridRow: "span 1", aspectRatio: "1/1" },
                  { gridRow: "span 1", aspectRatio: "4/3" },
                ];
                const span = spans[i % spans.length];
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="group"
                    style={{ position: "relative", borderRadius: "0.75rem", overflow: "hidden" }}
                  >
                    <div
                      className="w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{ aspectRatio: span.aspectRatio, backgroundImage: `url(${url})` }}
                    />
                    {caption && (
                      <div
                        className="absolute bottom-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{ background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent)", padding: "2rem 1rem 1rem" }}
                      >
                        <p className="font-accent text-white text-center" style={{ fontSize: "15px" }}>{caption}</p>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Back link */}
        <div style={{ maxWidth: "620px", marginLeft: "auto", marginRight: "auto", padding: "4rem 2rem 2rem" }}>
          <div style={{ borderTop: "1px solid rgba(26,26,46,0.06)", paddingTop: "2rem" }}>
            <Link href="/lifestyle" className="text-orange font-semibold hover:underline text-sm">
              &larr; Back to Soil & Studio
            </Link>
          </div>
        </div>

        <div style={{ height: "80px" }} />
      </div>
    </div>
  );
}
