"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";


export default function AboutPage() {
  return (
    <div className="pt-8">
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection>
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 rounded-3xl overflow-hidden aspect-[3/4] shadow-2xl"
              >
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url(/images/harini.jpg)",
                  }}
                />
              </motion.div>
              <div className="absolute -top-4 -right-4 w-full h-full rounded-3xl bg-gradient-to-br from-orange to-amber opacity-20 -z-0" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-6 -left-6 w-24 h-24 border-4 border-amber/30 rounded-full"
              />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="space-y-6" style={{ overflow: "visible" }}>
              <span className="inline-block px-5 py-2 bg-orange/10 text-orange rounded-full font-accent text-2xl">
                aloha! ✦
              </span>
              <h1 className="font-accent text-5xl md:text-6xl" style={{ lineHeight: 1.3, paddingRight: "0.3em" }}>
                I&apos;m{" "}
                <span className="gradient-text font-bold">Harini&nbsp;</span>
              </h1>
              <div className="font-accent text-dark/55 text-2xl" style={{ lineHeight: 1.8, marginTop: "1.5rem" }}>
                <p>
                  Welcome to my little corner of the internet! I&apos;m someone who is
                  full of life — endlessly curious, always chasing the next adventure,
                  and forever falling in love with new places, people, and experiences.
                </p>
                <p style={{ marginTop: "1.25rem" }}>
                  I started this blog to write about the things I love outside of
                  work — traveling, cooking experiments, creative hobbies, and
                  everything in between. If it makes me feel alive, it ends up here.
                </p>
                <p style={{ marginTop: "1.25rem" }}>
                  If there&apos;s one thing I know for sure, it&apos;s that love is the most
                  powerful force there is. Love for what you do, love for the people
                  around you, love for the world and all its chaos — it has the
                  strength to change anything and everything.
                </p>
                <p style={{ marginTop: "1.25rem" }}>
                  Age is just a number — and I love meeting fellow adventurers who
                  aren&apos;t afraid to try something new, whether that&apos;s a first pottery
                  class at 40 or a solo trip at 20. If that sounds like you, you&apos;re
                  in the right place.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="gradient-bg py-20" style={{ textAlign: "center" }}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-accent text-5xl mb-4 text-white"
          style={{ textAlign: "center" }}
        >
          Send Me a Postcard
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-accent text-white/80 text-2xl mb-8 px-6"
          style={{ textAlign: "center" }}
        >
          Got a travel recommendation? A recipe I need to try? Or just want
          to say hi? I&apos;d love to hear from you.
        </motion.p>
        <motion.a
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          href="mailto:hello@lovelife.travel"
          className="inline-block font-accent text-white text-2xl group hover:text-white/80 transition-colors"
        >
          Say Hello
        </motion.a>
      </section>
    </div>
  );
}
