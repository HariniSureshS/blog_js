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
  tags?: string[];
}

const colorMap: Record<string, string> = {
  orange: "bg-orange/10 text-orange",
  amber: "bg-amber/10 text-amber",
  green: "bg-amber/10 text-amber",
  olive: "bg-orange/10 text-orange",
};

export default function HorizontalCard({
  title,
  excerpt,
  category,
  date,
  image,
  href,
  color = "orange",
  tags,
}: Props) {
  return (
    <Link href={href}>
      <motion.div
        whileHover={{ y: -4 }}
        className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row group cursor-pointer"
      >
        <div className="img-zoom sm:w-2/5 aspect-square sm:aspect-auto">
          <div
            className="w-full h-full min-h-[200px] bg-cover bg-center"
            style={{ backgroundImage: `url(${image})` }}
          />
        </div>
        <div className="p-6 sm:w-3/5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  colorMap[color] || colorMap.orange
                }`}
              >
                {category}
              </span>
              <span className="text-dark/40 text-sm">{date}</span>
            </div>
            <h3 className="font-body text-xl font-extrabold text-dark group-hover:text-orange transition-colors leading-snug">
              {title}
            </h3>
            <p className="text-dark/55 text-sm mt-2 line-clamp-2">{excerpt}</p>
          </div>
          {tags && tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-cream rounded-full text-xs text-dark/50 font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </Link>
  );
}
