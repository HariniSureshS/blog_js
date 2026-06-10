"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import AnimatedSection from "@/components/AnimatedSection";
import { getPostsBySection } from "@/data/posts";

const lifestylePosts = getPostsBySection("lifestyle");

export default function LifestylePage() {
  return (
    <div>
      <PageHero
        title="Soil & Studio"
        subtitle="gardening, painting, pottery, resin & all my beautiful messes"
        emoji="🎨"
        gradient="from-amber to-orange-light"
        layout="minimal"
      />

      <section className="relative px-6 md:px-12 lg:px-20 pt-16 pb-32">
        {/* Blobs container — overflow hidden only on this */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ y: [0, -30, 0], x: [0, 10, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-32 right-6 w-44 h-44 bg-orange/10 blob hidden lg:block"
          />
          <motion.div
            animate={{ y: [0, 25, 0] }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute top-[45%] right-20 w-36 h-36 bg-amber/12 blob hidden lg:block"
          />
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="absolute top-[75%] right-10 w-28 h-28 bg-gold/10 blob hidden lg:block"
          />
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="absolute top-[25%] left-6 w-28 h-28 bg-gold/8 blob hidden lg:block"
          />
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            className="absolute top-[65%] left-10 w-36 h-36 bg-orange/8 blob hidden lg:block"
          />
        </div>

        <div className="max-w-7xl mx-auto relative">
          {/* Vertical timeline line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-orange/15 to-transparent hidden md:block" />

          <div className="space-y-28">
            {lifestylePosts.map((post, i) => {
              const isEven = i % 2 === 0;
              const num = String(i + 1).padStart(2, "0");
              return (
                <AnimatedSection key={post.slug} delay={0.1}>
                  {/* Timeline dot */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-orange/30 z-10" style={{ marginTop: "3rem" }} />

                  <Link href={`/post/${post.slug}`} className="group block relative">
                    <div className={`flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} items-center gap-8 md:gap-16`}>
                      {/* Text side */}
                      <div className={`md:w-1/2 relative ${isEven ? "md:text-right md:pr-12" : "md:text-left md:pl-12"}`}>
                        {/* Big faded number */}
                        <span className={`absolute top-[-2rem] font-body text-[7rem] font-extrabold text-orange/[0.06] leading-none select-none ${isEven ? "right-0" : "left-0"}`}>
                          {num}
                        </span>

                        <span className="font-accent text-orange text-lg relative">{post.category}</span>
                        <h2 className="font-body text-2xl md:text-3xl font-extrabold text-dark group-hover:text-orange transition-colors leading-snug mt-2 relative">
                          {post.title}
                        </h2>
                        <p className="text-dark/45 mt-3 leading-relaxed relative">
                          {post.excerpt}
                        </p>
                        <div className={`flex items-center gap-4 mt-4 ${isEven ? "md:justify-end" : "md:justify-start"}`}>
                          <span className="text-dark/25 text-sm">{post.date}</span>
                          <span className="text-orange/60 font-semibold text-sm group-hover:text-orange group-hover:translate-x-1 inline-block transition-all">
                            read story &rarr;
                          </span>
                        </div>
                      </div>

                      {/* Image */}
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.4 }}
                        className="md:w-1/2 rounded-2xl overflow-hidden shadow-sm group-hover:shadow-xl transition-shadow duration-300"
                      >
                        <div
                          className="w-full aspect-[3/2] bg-cover bg-center"
                          style={{ backgroundImage: `url(${post.image})` }}
                        />
                      </motion.div>
                    </div>
                  </Link>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>
      <div style={{ height: "200px" }} aria-hidden="true" />
    </div>
  );
}
