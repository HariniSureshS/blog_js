"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { Post } from "@/data/posts";

export default function BookshelfTemplate({ post }: { post: Post }) {
  const data = post.bookData;
  if (!data) return null;

  return (
    <div className="min-h-screen w-full" style={{ background: "linear-gradient(180deg, var(--warm-white) 0%, var(--cream) 100%)" }}>

      <div style={{ maxWidth: "640px", marginLeft: "auto", marginRight: "auto", padding: "0 2rem" }}>

        {/* Header */}
        <div style={{ paddingTop: "4rem" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3" style={{ marginBottom: "2rem" }}>
              <Link href="/thoughts" className="font-accent text-orange hover:underline" style={{ fontSize: "18px" }}>
                Sweat & Soul
              </Link>
              <span className="text-dark/15">·</span>
              <span className="font-accent text-dark/30" style={{ fontSize: "18px" }}>Books</span>
              <span className="text-dark/15">·</span>
              <span className="font-accent text-dark/30" style={{ fontSize: "18px" }}>{post.date}</span>
            </div>
          </motion.div>
        </div>

        {/* Book cover + info — side by side */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-8 items-start"
        >
          {/* Book cover */}
          <motion.div
            whileHover={{ rotate: 0, scale: 1.03 }}
            className="shrink-0 shadow-xl"
            style={{ width: "200px", borderRadius: "4px 12px 12px 4px", overflow: "hidden", transform: "rotate(-2deg)" }}
          >
            <div
              className="w-full bg-cover bg-center"
              style={{ aspectRatio: "2/3", backgroundImage: `url(${post.image})` }}
            />
          </motion.div>

          {/* Book info */}
          <div style={{ flex: 1 }}>
            <h1 className="font-body text-3xl sm:text-4xl font-extrabold text-dark" style={{ lineHeight: 1.2 }}>
              {post.title}
            </h1>

            <p className="font-accent text-dark/40" style={{ fontSize: "20px", marginTop: "0.5rem" }}>
              by {data.author}
            </p>

            {/* Star rating */}
            <div className="flex items-center gap-1" style={{ marginTop: "1.25rem" }}>
              {[1, 2, 3, 4, 5].map((s) => (
                <span key={s} style={{ fontSize: "1.3rem", color: s <= data.rating ? "var(--orange)" : "rgba(26,26,46,0.1)" }}>
                  ★
                </span>
              ))}
              <span className="font-accent text-dark/30" style={{ marginLeft: "0.5rem", fontSize: "16px" }}>
                {data.rating}/5
              </span>
            </div>

            <p className="text-dark/45 leading-relaxed" style={{ marginTop: "1.25rem", fontSize: "17px" }}>
              {post.excerpt}
            </p>

            {post.mood && (
              <div style={{ marginTop: "1rem" }}>
                <span className="font-accent" style={{ fontSize: "15px", padding: "0.35rem 0.9rem", background: "rgba(231,111,81,0.08)", color: "var(--orange)", borderRadius: "2rem" }}>
                  {post.mood}
                </span>
              </div>
            )}
          </div>
        </motion.div>

        {/* Divider */}
        <div style={{ height: "1px", background: "rgba(26,26,46,0.06)", margin: "3rem 0" }} />

        {/* Review body */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          {data.body.split("\n\n").map((p, i) => (
            <p key={i} className="text-dark/55 text-lg leading-[1.9]" style={{ marginBottom: "1.5rem" }}>
              {p}
            </p>
          ))}
        </motion.div>

        {/* Favorite quote — pull quote style */}
        {data.favoriteQuote && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ margin: "2.5rem 0", padding: "2rem 2.5rem", borderLeft: "3px solid var(--orange)", background: "rgba(231,111,81,0.03)", borderRadius: "0 1rem 1rem 0" }}
          >
            <p className="font-accent text-dark/50" style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.75rem" }}>Favorite quote</p>
            <p className="font-accent text-dark/60" style={{ fontSize: "24px", lineHeight: 1.6, fontStyle: "italic" }}>
              &ldquo;{data.favoriteQuote}&rdquo;
            </p>
          </motion.div>
        )}

        {/* Read this if... */}
        {data.readThisIf && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ margin: "2rem 0", padding: "2rem", background: "white", borderRadius: "1rem", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}
          >
            <p className="font-accent text-orange" style={{ fontSize: "14px", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.75rem" }}>Read this if...</p>
            <p className="font-accent text-dark/55" style={{ fontSize: "20px", lineHeight: 1.7 }}>
              {data.readThisIf}
            </p>
          </motion.div>
        )}

        {/* Back link */}
        <div style={{ padding: "3rem 0 2rem", borderTop: "1px solid rgba(26,26,46,0.06)", marginTop: "2rem" }}>
          <Link href="/thoughts" className="font-accent text-orange hover:underline" style={{ fontSize: "16px" }}>
            &larr; back to sweat & soul
          </Link>
        </div>

        <div style={{ height: "80px" }} />
      </div>
    </div>
  );
}
