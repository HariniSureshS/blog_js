"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { Post } from "@/data/posts";

function JournalParagraphs({ text }: { text: string }) {
  const blocks = text.split("\n\n");
  return (
    <>
      {blocks.map((block, i) => {
        // Single image
        const singleImg = block.match(/^\[img:(.*?)\]$/);
        if (singleImg) {
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{ margin: "2.5rem auto", maxWidth: "80%" }}
            >
              <div className="group" style={{ borderRadius: "0.5rem", overflow: "hidden", position: "relative" }}>
                <div
                  className="w-full bg-cover bg-center"
                  style={{ aspectRatio: "3/2", backgroundImage: `url(${singleImg[1]})` }}
                />
              </div>
            </motion.div>
          );
        }

        // Image with caption
        const captionImg = block.match(/^\[img:(https?:\/\/[^\|]+)\|([^\]]+)\]$/);
        if (captionImg && !captionImg[2].startsWith("http")) {
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{ margin: "2.5rem auto", maxWidth: "80%" }}
            >
              <div style={{ borderRadius: "0.5rem", overflow: "hidden" }}>
                <div
                  className="w-full bg-cover bg-center"
                  style={{ aspectRatio: "3/2", backgroundImage: `url(${captionImg[1]})` }}
                />
              </div>
              <p className="font-accent text-dark/30" style={{ marginTop: "0.6rem", fontSize: "18px", textAlign: "center" }}>
                {captionImg[2]}
              </p>
            </motion.div>
          );
        }

        // Regular paragraph
        return (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="font-accent text-dark/55"
            style={{ fontSize: "22px", lineHeight: 1.9, marginBottom: "1.5rem" }}
          >
            {block}
          </motion.p>
        );
      })}
    </>
  );
}

export default function JournalTemplate({ post }: { post: Post }) {
  const data = post.journalData;
  if (!data) return null;

  return (
    <div className="min-h-screen w-full" style={{ background: "var(--warm-white)" }}>

      {/* Notebook texture — subtle lines */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
        {/* Faint ruled lines */}
        <div style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "repeating-linear-gradient(to bottom, transparent, transparent 38px, rgba(231,111,81,0.04) 38px, rgba(231,111,81,0.04) 39px)",
          backgroundSize: "100% 39px",
        }} />
        {/* Left margin line */}
        <div style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: "calc(50% - 320px)",
          width: "1px",
          background: "rgba(231,111,81,0.06)",
        }} />
      </div>

      <div style={{ position: "relative", zIndex: 1 }}>

        {/* Header */}
        <div style={{ maxWidth: "640px", marginLeft: "auto", marginRight: "auto", padding: "4rem 2.5rem 0" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* Date stamp — like a diary entry */}
            <div className="flex items-center gap-3" style={{ marginBottom: "2rem" }}>
              <Link href="/thoughts" className="font-accent text-orange hover:underline" style={{ fontSize: "18px" }}>
                Sweat & Soul
              </Link>
              <span className="text-dark/15">·</span>
              <span className="font-accent text-dark/30" style={{ fontSize: "18px" }}>{post.category}</span>
            </div>

            <p className="font-accent text-dark/25" style={{ fontSize: "20px", marginBottom: "0.75rem" }}>
              {post.date}
            </p>

            {/* Title — large, handwritten */}
            <h1 className="font-accent text-dark" style={{ fontSize: "3rem", lineHeight: 1.2, fontWeight: 700 }}>
              {post.title}
            </h1>

            {/* Mood tag */}
            {post.mood && (
              <div style={{ marginTop: "1.25rem" }}>
                <span
                  className="font-accent"
                  style={{ fontSize: "16px", padding: "0.4rem 1rem", background: "rgba(231,111,81,0.08)", color: "var(--orange)", borderRadius: "2rem" }}
                >
                  feeling {post.mood.toLowerCase()}
                </span>
              </div>
            )}

            {/* Excerpt */}
            <p className="font-accent text-dark/35" style={{ fontSize: "20px", marginTop: "1.5rem", lineHeight: 1.7 }}>
              {post.excerpt}
            </p>
          </motion.div>
        </div>

        {/* Hero image — if exists, like a photo taped into a journal */}
        {post.image && (
          <motion.div
            initial={{ opacity: 0, rotate: -1 }}
            animate={{ opacity: 1, rotate: -1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            style={{ maxWidth: "500px", marginLeft: "auto", marginRight: "auto", padding: "2.5rem 2.5rem 0" }}
          >
            <div className="bg-white shadow-md" style={{ padding: "0.6rem 0.6rem 2rem", borderRadius: "2px", transform: "rotate(-1deg)" }}>
              <div
                className="w-full bg-cover bg-center"
                style={{ aspectRatio: "4/3", backgroundImage: `url(${post.image})` }}
              />
              <p className="font-accent text-dark/25 text-center" style={{ marginTop: "0.5rem", fontSize: "16px" }}>
                {post.excerpt.split("—")[0]?.trim() || ""}
              </p>
            </div>
          </motion.div>
        )}

        {/* Pen stroke divider */}
        <div style={{ maxWidth: "100px", margin: "2.5rem auto", height: "2px", background: "var(--orange)", opacity: 0.2, borderRadius: "1px" }} />

        {/* Journal body — handwritten feel */}
        <div style={{ maxWidth: "640px", marginLeft: "auto", marginRight: "auto", padding: "0 2.5rem" }}>
          <JournalParagraphs text={data.body} />
        </div>

        {/* Sign off */}
        {data.signOff && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ maxWidth: "640px", marginLeft: "auto", marginRight: "auto", padding: "2rem 2.5rem 0", textAlign: "right" }}
          >
            <div style={{ borderTop: "1px solid rgba(231,111,81,0.1)", paddingTop: "2rem", display: "inline-block" }}>
              <p className="font-accent text-dark/30" style={{ fontSize: "22px", fontStyle: "italic" }}>
                {data.signOff}
              </p>
            </div>
          </motion.div>
        )}

        {/* Back link */}
        <div style={{ maxWidth: "640px", marginLeft: "auto", marginRight: "auto", padding: "4rem 2.5rem 2rem" }}>
          <div style={{ borderTop: "1px solid rgba(26,26,46,0.06)", paddingTop: "1.5rem" }}>
            <Link href="/thoughts" className="font-accent text-orange hover:underline" style={{ fontSize: "16px" }}>
              &larr; back to sweat & soul
            </Link>
          </div>
        </div>

        <div style={{ height: "80px" }} />
      </div>
    </div>
  );
}
