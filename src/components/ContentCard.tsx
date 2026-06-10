"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface Props {
  title: string;
  excerpt: string;
  category: string;
  date: string;
  image: string;
  href: string;
  color?: string;
}

export default function ContentCard({
  title,
  excerpt,
  category,
  date,
  image,
  href,
  color = "orange",
}: Props) {
  const colorMap: Record<string, string> = {
    orange: "bg-orange/10 text-orange",
    amber: "bg-amber/10 text-amber",
    green: "bg-amber/10 text-amber",
    olive: "bg-orange/10 text-orange",
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <Link href={href} className="block group">
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300">
          <div className="img-zoom aspect-[4/3] relative">
            <div
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${image})` }}
            />
            <div className="absolute top-4 left-4">
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  colorMap[color] || colorMap.orange
                }`}
              >
                {category}
              </span>
            </div>
          </div>
          <div className="p-6 space-y-3">
            <p className="text-dark/40 text-sm font-medium">{date}</p>
            <h3 className="font-body text-xl font-extrabold text-dark group-hover:text-orange transition-colors leading-snug">
              {title}
            </h3>
            <p className="text-dark/60 text-sm leading-relaxed line-clamp-2">
              {excerpt}
            </p>
            <div className="flex items-center gap-2 text-orange text-sm font-medium pt-1">
              <span>Read more</span>
              <motion.span
                className="inline-block"
                animate={{ x: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                &rarr;
              </motion.span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
