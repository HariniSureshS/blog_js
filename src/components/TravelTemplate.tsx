"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import type { Post } from "@/data/posts";

const tabs = [
  { id: "the-route", label: "The Route" },
  { id: "best-bits", label: "Best Bits" },
  { id: "the-stay", label: "Home Base" },
  { id: "pack-this", label: "Pack This" },
  { id: "the-wallet", label: "The Wallet" },
  { id: "through-my-lens", label: "Postcards" },
];

function Paragraphs({ text }: { text: string }) {
  const blocks = text.split("\n\n");

  return (
    <>
      {blocks.map((block, i) => {
        // Single image: [img:url]
        const singleImg = block.match(/^\[img:(.*?)\]$/);
        if (singleImg) {
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{ margin: "2.5rem auto", maxWidth: "75%", borderRadius: "0.75rem", overflow: "hidden", position: "relative" }}
              className="group cursor-pointer"
            >
              <div
                className="w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ aspectRatio: "3/2", backgroundImage: `url(${singleImg[1]})` }}
              />
              <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.12) 100%)", pointerEvents: "none" }} />
            </motion.div>
          );
        }

        // Two images side by side: [img:url1|url2]
        const pairImg = block.match(/^\[img:(.*?)\|(.*?)\]$/);
        if (pairImg) {
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-3"
              style={{ margin: "2.5rem 0" }}
            >
              {[pairImg[1], pairImg[2]].map((url, j) => (
                <div key={j} className="group cursor-pointer" style={{ borderRadius: "0.75rem", overflow: "hidden", position: "relative" }}>
                  <div
                    className="w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ aspectRatio: "4/3", backgroundImage: `url(${url})` }}
                  />
                  <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.12) 100%)", pointerEvents: "none" }} />
                </div>
              ))}
            </motion.div>
          );
        }

        // Image with caption: [img:url|caption text]
        const captionImg = block.match(/^\[img:(https?:\/\/[^\|]+)\|([^\]]+)\]$/);
        if (captionImg && !captionImg[2].startsWith("http")) {
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{ margin: "2.5rem auto", maxWidth: "75%" }}
            >
              <div className="group cursor-pointer" style={{ borderRadius: "0.75rem", overflow: "hidden", position: "relative" }}>
                <div
                  className="w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ aspectRatio: "3/2", backgroundImage: `url(${captionImg[1]})` }}
                />
                <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.12) 100%)", pointerEvents: "none" }} />
              </div>
              <p className="font-accent text-dark/35 text-center" style={{ marginTop: "0.75rem", fontSize: "17px" }}>
                {captionImg[2]}
              </p>
            </motion.div>
          );
        }

        // Regular paragraph
        return (
          <p key={i} className="text-dark/60 text-lg leading-[1.9]" style={{ marginBottom: "1.75rem" }}>
            {block}
          </p>
        );
      })}
    </>
  );
}

export default function TravelTemplate({ post }: { post: Post }) {
  const data = post.travelData;
  const [activeTab, setActiveTab] = useState("the-route");

  if (!data) return null;

  const visibleTabs = tabs.filter(
    (t) => t.id !== "the-stay" || data.theStay
  );

  const getContent = () => {
    switch (activeTab) {
      case "the-route": return { title: "The Route", text: data.route };
      case "best-bits": return { title: "Best Bits", text: data.bestBits };
      case "the-stay": return { title: "The Stay", text: data.theStay || "" };
      case "pack-this": return { title: "Pack This", text: data.packThis };
      case "the-wallet": return { title: "The Wallet", text: data.theWallet };
      case "through-my-lens": return null;
      default: return null;
    }
  };

  const content = getContent();

  return (
    <div className="bg-cream min-h-screen w-full">

      {/* Title — centered */}
      <div style={{ maxWidth: "680px", marginLeft: "auto", marginRight: "auto", padding: "0 2rem" }}>
        <header style={{ paddingTop: "4rem", paddingBottom: "2rem", textAlign: "center" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center justify-center gap-3 flex-wrap" style={{ marginBottom: "1.5rem" }}>
              <Link href="/travel" className="text-orange font-semibold text-sm hover:underline">Off the Map</Link>
              <span className="text-dark/20">·</span>
              <span className="text-dark/45 text-sm">{post.category}</span>
              <span className="text-dark/20">·</span>
              <span className="text-dark/45 text-sm">{post.date}</span>
            </div>

            <h1 className="font-body text-4xl sm:text-5xl font-extrabold text-dark leading-[1.15] tracking-tight">
              {post.title}
            </h1>

            <p className="text-dark/45 text-xl leading-[1.7]" style={{ marginTop: "1.5rem" }}>
              {post.excerpt}
            </p>

            <p className="text-dark/30 text-sm" style={{ marginTop: "1.25rem" }}>{post.readTime}</p>
          </motion.div>
        </header>

      </div>

      {/* Image + Sidebar + Content — sidebar starts parallel to image */}
      <div style={{ position: "relative", maxWidth: "680px", marginLeft: "auto", marginRight: "auto", padding: "0 2rem" }}>

        {/* Sidebar — in the left margin, parallel to image */}
        <aside
          className="hidden lg:block"
          style={{ position: "absolute", right: "calc(100% + 3rem)", top: "0", width: "160px" }}
        >
          <nav className="sticky" style={{ top: "3rem" }}>
            <div className="flex flex-col">
              {visibleTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`text-left transition-colors duration-200 ${
                    activeTab === tab.id
                      ? "text-orange font-bold"
                      : "text-dark/35 hover:text-dark/60"
                  }`}
                  style={{ padding: "0.6rem 0", fontSize: "15px" }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div style={{ height: "1px", background: "rgba(26,26,46,0.06)", margin: "1.25rem 0", width: "5rem" }} />
            <Link
              href="/travel"
              className="text-dark/25 hover:text-orange transition-colors"
              style={{ fontSize: "13px" }}
            >
              &larr; Back
            </Link>
          </nav>
        </aside>

        {/* Image — with vignette + hover zoom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ marginBottom: "3.5rem", borderRadius: "0.75rem", overflow: "hidden", position: "relative" }}
          className="group cursor-pointer"
        >
          <div
            className="w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
            style={{ aspectRatio: "2/1", backgroundImage: `url(${post.image})` }}
          />
          {/* Vignette overlay */}
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.15) 100%)", pointerEvents: "none" }} />
        </motion.div>

        {/* Mobile dropdown */}
        <div className="lg:hidden" style={{ marginBottom: "2rem" }}>
          <select
            value={activeTab}
            onChange={(e) => setActiveTab(e.target.value)}
            className="w-full bg-white rounded-xl text-dark/70 font-semibold border border-dark/8"
            style={{ padding: "0.75rem 1rem", fontSize: "16px" }}
          >
            {visibleTabs.map((tab) => (
              <option key={tab.id} value={tab.id}>
                {tab.label}
              </option>
            ))}
          </select>
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* The Route — timeline style */}
            {activeTab === "the-route" && content && (
              <div>
                <h2 className="font-body text-4xl font-extrabold text-dark" style={{ marginBottom: "1rem" }}>
                  {content.title}
                </h2>
                <p className="font-accent text-dark/30 text-lg" style={{ marginBottom: "2.5rem" }}>the journey, step by step</p>
                <div style={{ borderLeft: "2px solid rgba(231,111,81,0.15)", paddingLeft: "2rem", marginLeft: "0.5rem" }}>
                  <Paragraphs text={content.text} />
                </div>
              </div>
            )}

            {/* Best Bits — pull-quote style */}
            {activeTab === "best-bits" && content && (
              <div>
                <h2 className="font-body text-4xl font-extrabold text-dark" style={{ marginBottom: "1rem" }}>
                  {content.title}
                </h2>
                <p className="font-accent text-dark/30 text-lg" style={{ marginBottom: "2.5rem" }}>moments worth remembering</p>
                {content.text.split("\n\n").map((p, i) => {
                  const isImg = p.match(/^\[img:(.*?)\]$/);
                  if (isImg) {
                    return (
                      <div key={i} style={{ margin: "2rem auto", maxWidth: "70%" }}>
                        <div className="w-full bg-cover bg-center rounded-lg" style={{ aspectRatio: "3/2", backgroundImage: `url(${isImg[1]})` }} />
                      </div>
                    );
                  }
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      style={{ marginBottom: "2.5rem", position: "relative", paddingLeft: "2rem" }}
                    >
                      <span style={{ position: "absolute", left: 0, top: "-0.5rem", fontSize: "4rem", lineHeight: 1, color: "var(--orange)", opacity: 0.2, fontFamily: "Georgia, serif" }}>&ldquo;</span>
                      <p className={`leading-[1.8] ${i === 0 ? "text-dark/70 text-xl font-semibold" : "text-dark/55 text-lg"}`}>
                        {p}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            )}

            {/* Home Base — warm cozy card */}
            {activeTab === "the-stay" && content && (
              <div>
                <h2 className="font-body text-4xl font-extrabold text-dark" style={{ marginBottom: "1rem" }}>
                  {content.title}
                </h2>
                <p className="font-accent text-dark/30 text-lg" style={{ marginBottom: "2.5rem" }}>where I called home</p>
                <div style={{ background: "linear-gradient(135deg, var(--warm-white), var(--cream))", borderRadius: "1.5rem", padding: "2.5rem 2.5rem 1.5rem", border: "1px solid rgba(231,111,81,0.1)", position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", top: "-2rem", right: "-1rem", fontSize: "8rem", opacity: 0.04, transform: "rotate(15deg)" }}>🏠</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.75rem" }}>
                    {[1,2,3,4,5].map((s) => (
                      <span key={s} style={{ color: "var(--orange)", fontSize: "1.1rem" }}>★</span>
                    ))}
                    <span className="font-accent text-dark/30" style={{ marginLeft: "0.5rem", fontSize: "15px" }}>would come back in a heartbeat</span>
                  </div>
                  <Paragraphs text={content.text} />
                </div>
              </div>
            )}

            {/* Pack This — checklist feel */}
            {activeTab === "pack-this" && content && (
              <div>
                <h2 className="font-body text-4xl font-extrabold text-dark" style={{ marginBottom: "1rem" }}>
                  {content.title}
                </h2>
                <p className="font-accent text-dark/30 text-lg" style={{ marginBottom: "2.5rem" }}>don't leave without these</p>
                {content.text.split("\n\n").map((p, i) => {
                  const isImg = p.match(/^\[img:(.*?)\]$/);
                  if (isImg) {
                    return (
                      <div key={i} style={{ margin: "2rem auto", maxWidth: "70%" }}>
                        <div className="w-full bg-cover bg-center rounded-lg" style={{ aspectRatio: "3/2", backgroundImage: `url(${isImg[1]})` }} />
                      </div>
                    );
                  }
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.06 }}
                      className="flex gap-4 items-start"
                      style={{ marginBottom: "1.5rem" }}
                    >
                      <span className="text-orange" style={{ fontSize: "1.25rem", marginTop: "0.15rem", flexShrink: 0 }}>✓</span>
                      <p className="text-dark/60 text-lg leading-[1.8]">{p}</p>
                    </motion.div>
                  );
                })}
              </div>
            )}

            {/* The Wallet — receipt/ledger style */}
            {activeTab === "the-wallet" && content && (
              <div>
                <h2 className="font-body text-4xl font-extrabold text-dark" style={{ marginBottom: "1rem" }}>
                  {content.title}
                </h2>
                <p className="font-accent text-dark/30 text-lg" style={{ marginBottom: "2.5rem" }}>the honest breakdown</p>
                <div style={{ background: "white", borderRadius: "0.5rem", padding: "2rem 2.5rem 1.5rem", boxShadow: "0 1px 8px rgba(0,0,0,0.05)", fontFamily: "monospace", position: "relative" }}>
                  {/* Receipt header */}
                  <div style={{ textAlign: "center", marginBottom: "1.5rem", paddingBottom: "1rem", borderBottom: "2px dashed rgba(26,26,46,0.1)" }}>
                    <p className="font-body font-extrabold text-dark" style={{ fontSize: "1.1rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>Trip Expenses</p>
                    <p className="text-dark/30" style={{ fontSize: "0.85rem", marginTop: "0.25rem" }}>{post.category} · {post.date}</p>
                  </div>
                  {content.text.split("\n\n").map((p, i) => (
                    <div key={i} style={{ padding: "0.75rem 0", borderBottom: "1px dashed rgba(26,26,46,0.06)" }}>
                      <p className="text-dark/55 text-base leading-[1.8]" style={{ fontFamily: "var(--font-body)" }}>{p}</p>
                    </div>
                  ))}
                  {/* Receipt footer */}
                  <div style={{ textAlign: "center", marginTop: "1.5rem", paddingTop: "1rem", borderTop: "2px dashed rgba(26,26,46,0.1)" }}>
                    <p className="font-accent text-dark/25" style={{ fontSize: "15px" }}>worth every penny ✦</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "through-my-lens" && (
              <div style={{ marginLeft: "-30%", marginRight: "-30%", width: "160%" }}>
                <h2 className="font-body text-4xl font-extrabold text-dark" style={{ marginBottom: "2.5rem", textAlign: "center" }}>
                  Postcards
                </h2>
                <div className="grid grid-cols-3 gap-8" style={{ padding: "0 1rem" }}>
                  {data.gallery.map((item, i) => {
                    const url = typeof item === "string" ? item : item.url;
                    const caption = typeof item === "string" ? "" : item.caption;
                    const rotations = [-3, 2, -1.5, 3, -2, 1.5];
                    const rotation = rotations[i % rotations.length];

                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.9, rotate: 0 }}
                        animate={{ opacity: 1, scale: 1, rotate: rotation }}
                        whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
                        transition={{ duration: 0.4, delay: i * 0.08 }}
                        className="bg-white shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer"
                        style={{ padding: "0.75rem 0.75rem 0", borderRadius: "4px" }}
                      >
                        <div
                          className="w-full bg-cover bg-center"
                          style={{ aspectRatio: "4/3", backgroundImage: `url(${url})` }}
                        />
                        {caption && (
                          <p className="font-accent text-dark/40 text-center" style={{ padding: "0.75rem 0.5rem 0.6rem", fontSize: "16px" }}>
                            {caption}
                          </p>
                        )}
                        {!caption && <div style={{ height: "0.75rem" }} />}
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Mobile back link */}
        <div className="lg:hidden" style={{ marginTop: "4rem", paddingTop: "2rem", borderTop: "1px solid rgba(26,26,46,0.08)" }}>
          <Link href="/travel" className="text-orange font-semibold hover:underline">
            &larr; Back to Off the Map
          </Link>
        </div>

        <div style={{ height: "5rem" }} />
      </div>

      <div style={{ height: "80px" }} aria-hidden="true" />
    </div>
  );
}
