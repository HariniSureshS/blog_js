"use client";

import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { getPostBySlug } from "@/data/posts";
import TravelTemplate from "@/components/TravelTemplate";
import StudioTemplate from "@/components/StudioTemplate";
import JournalTemplate from "@/components/JournalTemplate";
import FitnessTemplate from "@/components/FitnessTemplate";
import BookshelfTemplate from "@/components/BookshelfTemplate";
import RecipeTemplate from "@/components/RecipeTemplate";
import ShowcaseTemplate from "@/components/ShowcaseTemplate";

const sectionNames: Record<string, string> = {
  travel: "Off the Map",
  lifestyle: "Soil & Studio",
  cooking: "Tried & Tasted",
  thoughts: "Sweat & Soul",
};

export default function PostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = getPostBySlug(slug);

  if (!post) {
    return (
      <div className="pt-32 pb-20 text-center">
        <h1 className="font-body text-4xl font-bold">Post not found</h1>
        <Link href="/" className="text-orange mt-4 inline-block">
          &larr; Go home
        </Link>
      </div>
    );
  }

  // Use travel template if available
  if (post.template === "travel" && post.travelData) {
    return <TravelTemplate post={post} />;
  }

  if (post.template === "studio" && post.studioData) {
    return <StudioTemplate post={post} />;
  }

  if (post.template === "journal" && post.journalData) {
    return <JournalTemplate post={post} />;
  }

  if (post.template === "fitness" && post.fitnessData) {
    return <FitnessTemplate post={post} />;
  }

  if (post.template === "bookshelf" && post.bookData) {
    return <BookshelfTemplate post={post} />;
  }

  if (post.template === "recipe" && post.recipeData) {
    return <RecipeTemplate post={post} />;
  }

  if (post.template === "showcase" && post.showcaseData) {
    return <ShowcaseTemplate post={post} />;
  }

  const paragraphs = post.content.split("\n\n");

  return (
    <div className="bg-cream">
      {/* Top nav breadcrumb */}
      <div className="max-w-4xl mx-auto px-6 pt-8">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 text-sm text-dark/40"
        >
          <Link href="/" className="hover:text-orange transition-colors">Home</Link>
          <span>/</span>
          <Link href={`/${post.section}`} className="hover:text-orange transition-colors">
            {sectionNames[post.section] || post.section}
          </Link>
          <span>/</span>
          <span className="text-dark/60">{post.category}</span>
        </motion.div>
      </div>

      {/* Title section */}
      <header className="max-w-4xl mx-auto px-6 pt-10 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="font-accent text-orange text-xl">{post.category}</span>
          <h1 className="font-body text-4xl sm:text-5xl md:text-6xl font-extrabold text-dark leading-[1.1] mt-3">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 mt-6 text-dark/40 text-sm">
            <span>{post.date}</span>
            <span className="w-1 h-1 rounded-full bg-dark/20" />
            <span>{post.readTime}</span>
            {post.mood && (
              <>
                <span className="w-1 h-1 rounded-full bg-dark/20" />
                <span className="px-3 py-1 rounded-full bg-orange/10 text-orange text-xs font-medium">
                  {post.mood}
                </span>
              </>
            )}
          </div>
        </motion.div>
      </header>

      {/* Hero image — rounded, not full bleed */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="max-w-5xl mx-auto px-6"
      >
        <div className="rounded-3xl overflow-hidden shadow-lg">
          <div
            className="w-full aspect-[2/1] bg-cover bg-center"
            style={{ backgroundImage: `url(${post.image})` }}
          />
        </div>
      </motion.div>

      {/* Recipe meta bar */}
      {post.section === "cooking" && (post.cookTime || post.difficulty) && (
        <div className="max-w-3xl mx-auto px-6 mt-8">
          <div className="flex flex-wrap items-center gap-6 text-sm bg-white rounded-2xl px-6 py-4 shadow-sm">
            {post.cookTime && (
              <div className="flex items-center gap-2">
                <span className="text-lg">⏱</span>
                <span className="text-dark/60">{post.cookTime}</span>
              </div>
            )}
            {post.difficulty && (
              <div className="flex items-center gap-2">
                <span className="text-lg">📊</span>
                <span className="text-dark/60">{post.difficulty}</span>
              </div>
            )}
            {post.tags && (
              <div className="flex gap-2 ml-auto">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-orange/10 text-orange rounded-full text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Article content */}
      <motion.article
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="max-w-3xl mx-auto px-6 py-16"
      >
        <div>
          {paragraphs.map((paragraph, i) => {
            // Handle bold headings
            if (paragraph.startsWith("**") && paragraph.endsWith("**")) {
              return (
                <h3
                  key={i}
                  className="font-body text-2xl font-extrabold text-dark mt-12 mb-4"
                >
                  {paragraph.replace(/\*\*/g, "")}
                </h3>
              );
            }
            // Handle headings with bold markers
            if (paragraph.startsWith("**")) {
              const parts = paragraph.split("**");
              return (
                <div key={i} className="mt-10 mb-3">
                  {parts.map((part, j) =>
                    j % 2 === 1 ? (
                      <h3
                        key={j}
                        className="font-body text-xl font-extrabold text-dark inline"
                      >
                        {part}
                      </h3>
                    ) : (
                      <span key={j} className="text-dark/65 leading-relaxed text-lg">
                        {part}
                      </span>
                    )
                  )}
                </div>
              );
            }
            // Handle list items
            if (paragraph.startsWith("- ") || paragraph.match(/^\d+\./)) {
              const items = paragraph.split("\n");
              return (
                <ul key={i} className="space-y-3 my-8 ml-2">
                  {items.map((item, j) => (
                    <li
                      key={j}
                      className="text-dark/65 leading-relaxed text-lg flex gap-3"
                    >
                      <span className="text-orange mt-1 shrink-0 text-sm">●</span>
                      <span>{item.replace(/^[-\d.]+\s*/, "")}</span>
                    </li>
                  ))}
                </ul>
              );
            }
            // Handle italics
            if (paragraph.includes("*") && !paragraph.includes("**")) {
              const parts = paragraph.split("*");
              return (
                <p key={i} className="text-dark/65 leading-[1.9] mb-7 text-lg">
                  {parts.map((part, j) =>
                    j % 2 === 1 ? (
                      <em key={j} className="text-dark/75 italic">
                        {part}
                      </em>
                    ) : (
                      <span key={j}>{part}</span>
                    )
                  )}
                </p>
              );
            }
            // First paragraph — drop cap style
            if (i === 0) {
              return (
                <p key={i} className="text-dark/65 leading-[1.9] mb-7 text-xl first-letter:text-5xl first-letter:font-extrabold first-letter:text-orange first-letter:float-left first-letter:mr-3 first-letter:mt-1">
                  {paragraph}
                </p>
              );
            }
            return (
              <p key={i} className="text-dark/65 leading-[1.9] mb-7 text-lg">
                {paragraph}
              </p>
            );
          })}
        </div>

        {/* Divider & back link */}
        <div className="mt-20 pt-10 border-t border-dark/8">
          <div className="flex items-center justify-between">
            <Link
              href={`/${post.section}`}
              className="group flex items-center gap-2 text-orange font-semibold hover:gap-3 transition-all"
            >
              <span className="group-hover:-translate-x-1 transition-transform">&larr;</span>
              Back to {sectionNames[post.section] || post.section}
            </Link>
            <Link
              href="/"
              className="text-dark/30 text-sm hover:text-orange transition-colors"
            >
              Home
            </Link>
          </div>
        </div>
      </motion.article>

      <div style={{ height: "100px" }} aria-hidden="true" />
    </div>
  );
}
