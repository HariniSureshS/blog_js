"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { Post } from "@/data/posts";

function BodyParagraphs({ text }: { text: string }) {
  const blocks = text.split("\n\n");
  return (
    <>
      {blocks.map((block, i) => {
        const singleImg = block.match(/^\[img:(.*?)\]$/);
        if (singleImg) {
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{ margin: "2.5rem auto", maxWidth: "85%", borderRadius: "0.75rem", overflow: "hidden" }}
            >
              <div className="w-full bg-cover bg-center" style={{ aspectRatio: "16/9", backgroundImage: `url(${singleImg[1]})` }} />
            </motion.div>
          );
        }

        const captionImg = block.match(/^\[img:(https?:\/\/[^\|]+)\|([^\]]+)\]$/);
        if (captionImg && !captionImg[2].startsWith("http")) {
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{ margin: "2.5rem auto", maxWidth: "85%" }}
            >
              <div style={{ borderRadius: "0.75rem", overflow: "hidden" }}>
                <div className="w-full bg-cover bg-center" style={{ aspectRatio: "16/9", backgroundImage: `url(${captionImg[1]})` }} />
              </div>
              <p className="font-accent text-dark/30 text-center" style={{ marginTop: "0.6rem", fontSize: "17px" }}>{captionImg[2]}</p>
            </motion.div>
          );
        }

        return (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-dark/55 text-lg leading-[1.9]"
            style={{ marginBottom: "1.5rem" }}
          >
            {block}
          </motion.p>
        );
      })}
    </>
  );
}

export default function FitnessTemplate({ post }: { post: Post }) {
  const data = post.fitnessData;
  if (!data) return null;

  return (
    <div className="min-h-screen w-full bg-cream">

      {/* Bold header band */}
      <div style={{ background: "linear-gradient(135deg, var(--dark) 0%, #2a2a3e 100%)", padding: "4rem 2rem 3.5rem" }}>
        <div style={{ maxWidth: "680px", marginLeft: "auto", marginRight: "auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3" style={{ marginBottom: "1.5rem" }}>
              <Link href="/thoughts" className="font-accent text-orange hover:underline" style={{ fontSize: "18px" }}>
                Sweat & Soul
              </Link>
              <span style={{ color: "rgba(255,255,255,0.2)" }}>·</span>
              <span className="font-accent" style={{ color: "rgba(255,255,255,0.4)", fontSize: "18px" }}>{post.date}</span>
            </div>

            <h1 className="font-body text-white font-extrabold" style={{ fontSize: "2.75rem", lineHeight: 1.15, letterSpacing: "-0.02em" }}>
              {post.title}
            </h1>

            <p className="font-accent" style={{ color: "rgba(255,255,255,0.4)", fontSize: "20px", marginTop: "1rem" }}>
              {post.excerpt}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Stats bar */}
      <div style={{ background: "white", borderBottom: "1px solid rgba(0,0,0,0.05)" }}>
        <div style={{ maxWidth: "680px", marginLeft: "auto", marginRight: "auto", padding: "0 2rem" }}>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex items-center justify-between"
            style={{ padding: "1.25rem 0" }}
          >
            <div className="flex items-center gap-2">
              <span style={{ fontSize: "1.25rem" }}>🏋️</span>
              <div>
                <p className="text-dark/30" style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.1em" }}>Type</p>
                <p className="font-body font-bold text-dark" style={{ fontSize: "15px" }}>{data.type}</p>
              </div>
            </div>
            <div style={{ width: "1px", height: "2rem", background: "rgba(0,0,0,0.06)" }} />
            <div className="flex items-center gap-2">
              <span style={{ fontSize: "1.25rem" }}>⏱</span>
              <div>
                <p className="text-dark/30" style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.1em" }}>Duration</p>
                <p className="font-body font-bold text-dark" style={{ fontSize: "15px" }}>{data.duration}</p>
              </div>
            </div>
            <div style={{ width: "1px", height: "2rem", background: "rgba(0,0,0,0.06)" }} />
            <div className="flex items-center gap-2">
              <span style={{ fontSize: "1.25rem" }}>🔥</span>
              <div>
                <p className="text-dark/30" style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.1em" }}>Difficulty</p>
                <p className="font-body font-bold text-dark" style={{ fontSize: "15px" }}>{data.difficulty}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Hero image */}
      {post.image && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{ maxWidth: "680px", marginLeft: "auto", marginRight: "auto", padding: "2.5rem 2rem 0" }}
        >
          <div className="group" style={{ borderRadius: "0.75rem", overflow: "hidden" }}>
            <div
              className="w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ aspectRatio: "2/1", backgroundImage: `url(${post.image})` }}
            />
          </div>
        </motion.div>
      )}

      {/* Body */}
      <div style={{ maxWidth: "680px", marginLeft: "auto", marginRight: "auto", padding: "3rem 2rem 0" }}>
        <BodyParagraphs text={data.body} />
      </div>

      {/* Verdict */}
      {data.verdict && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ maxWidth: "680px", marginLeft: "auto", marginRight: "auto", padding: "2rem 2rem 0" }}
        >
          <div style={{ background: "linear-gradient(135deg, var(--orange), var(--amber))", borderRadius: "1rem", padding: "2rem 2.5rem" }}>
            <p className="font-accent text-white" style={{ fontSize: "14px", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.75rem", opacity: 0.7 }}>My Verdict</p>
            <p className="font-accent text-white" style={{ fontSize: "22px", lineHeight: 1.7 }}>
              {data.verdict}
            </p>
          </div>
        </motion.div>
      )}

      {/* Back link */}
      <div style={{ maxWidth: "680px", marginLeft: "auto", marginRight: "auto", padding: "4rem 2rem 2rem" }}>
        <div style={{ borderTop: "1px solid rgba(26,26,46,0.06)", paddingTop: "1.5rem" }}>
          <Link href="/thoughts" className="text-orange font-semibold hover:underline text-sm">
            &larr; Back to Sweat & Soul
          </Link>
        </div>
      </div>

      <div style={{ height: "80px" }} />
    </div>
  );
}
