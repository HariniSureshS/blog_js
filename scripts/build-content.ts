import fs from "fs";
import path from "path";
import matter from "gray-matter";

const CONTENT_DIR = path.join(process.cwd(), "content");
const OUTPUT_FILE = path.join(process.cwd(), "src", "data", "posts.generated.ts");

const SECTIONS = ["travel", "lifestyle", "cooking", "thoughts"] as const;

interface RawPost {
  slug: string;
  section: string;
  frontmatter: Record<string, unknown>;
  body: string;
}

function readMarkdownFiles(): RawPost[] {
  const posts: RawPost[] = [];

  for (const section of SECTIONS) {
    const sectionDir = path.join(CONTENT_DIR, section);
    if (!fs.existsSync(sectionDir)) continue;

    const files = fs.readdirSync(sectionDir).filter(
      (f) => f.endsWith(".md") && !f.startsWith("_")
    );

    for (const file of files) {
      const filePath = path.join(sectionDir, file);
      const raw = fs.readFileSync(filePath, "utf-8");
      const { data, content } = matter(raw);
      const slug = file.replace(/\.md$/, "");

      posts.push({
        slug,
        section,
        frontmatter: data,
        body: content.trim(),
      });
    }
  }

  return posts;
}

function escapeForTemplate(str: string): string {
  return str.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$/g, "\\$");
}

function stringifyGallery(
  gallery: (string | { url: string; caption?: string })[]
): string {
  const items = gallery.map((item) => {
    if (typeof item === "string") {
      return `"${escapeForDoubleQuote(item)}"`;
    }
    if (item.caption) {
      return `{ url: "${escapeForDoubleQuote(item.url)}", caption: "${escapeForDoubleQuote(item.caption)}" }`;
    }
    return `"${escapeForDoubleQuote(item.url)}"`;
  });
  return `[${items.join(", ")}]`;
}

function escapeForDoubleQuote(str: string): string {
  return str.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

function stringifyStringArray(arr: string[]): string {
  return `[${arr.map((s) => `"${escapeForDoubleQuote(s)}"`).join(", ")}]`;
}

function stringifySupplies(
  supplies: { name: string; link?: string }[]
): string {
  const items = supplies.map((s) => {
    if (s.link) {
      return `{ name: "${escapeForDoubleQuote(s.name)}", link: "${s.link}" }`;
    }
    return `{ name: "${escapeForDoubleQuote(s.name)}" }`;
  });
  return `[${items.join(", ")}]`;
}

function buildPostEntry(post: RawPost): string {
  const fm = post.frontmatter;
  const lines: string[] = [];

  lines.push("  {");
  lines.push(`    slug: "${post.slug}",`);
  lines.push(`    title: "${escapeForDoubleQuote(fm.title as string)}",`);
  lines.push(`    excerpt: "${escapeForDoubleQuote(fm.excerpt as string)}",`);
  lines.push(`    content: \`${escapeForTemplate(post.body)}\`,`);
  lines.push(`    category: "${escapeForDoubleQuote(fm.category as string)}",`);
  lines.push(`    section: "${post.section}",`);
  lines.push(`    date: "${fm.date as string}",`);
  lines.push(`    readTime: "${fm.readTime as string}",`);
  lines.push(`    image: "${fm.image as string}",`);
  lines.push(`    color: "${fm.color as string}",`);

  if (fm.tags) {
    lines.push(`    tags: ${JSON.stringify(fm.tags)},`);
  }
  if (fm.difficulty) {
    lines.push(`    difficulty: "${fm.difficulty}",`);
  }
  if (fm.cookTime) {
    lines.push(`    cookTime: "${fm.cookTime}",`);
  }
  if (fm.mood) {
    lines.push(`    mood: "${fm.mood}",`);
  }
  if (fm.template) {
    lines.push(
      `    template: "${fm.template}" as const,`
    );
  }

  // Template-specific data
  if (fm.template === "travel" && fm.travelData) {
    const td = fm.travelData as Record<string, unknown>;
    lines.push("    travelData: {");
    lines.push(`      route: \`${escapeForTemplate(td.route as string)}\`,`);
    lines.push(
      `      bestBits: \`${escapeForTemplate(td.bestBits as string)}\`,`
    );
    if (td.theStay) {
      lines.push(
        `      theStay: \`${escapeForTemplate(td.theStay as string)}\`,`
      );
    }
    lines.push(
      `      packThis: \`${escapeForTemplate(td.packThis as string)}\`,`
    );
    lines.push(
      `      theWallet: \`${escapeForTemplate(td.theWallet as string)}\`,`
    );
    lines.push(
      `      gallery: ${stringifyGallery(td.gallery as (string | { url: string; caption?: string })[])},`
    );
    lines.push("    },");
  }

  if (fm.template === "studio" && fm.studioData) {
    const sd = fm.studioData as Record<string, unknown>;
    lines.push("    studioData: {");
    if (sd.backgroundImage) {
      lines.push(`      backgroundImage: "${sd.backgroundImage}",`);
    }
    if (sd.story) {
      lines.push(
        `      story: \`${escapeForTemplate(sd.story as string)}\`,`
      );
    }
    if (sd.process) {
      lines.push(
        `      process: ${stringifyGallery(sd.process as (string | { url: string; caption?: string })[])},`
      );
    }
    if (sd.supplies) {
      lines.push(
        `      supplies: ${stringifySupplies(sd.supplies as { name: string; link?: string }[])},`
      );
    }
    if (sd.gallery) {
      lines.push(
        `      gallery: ${stringifyGallery(sd.gallery as (string | { url: string; caption?: string })[])},`
      );
    }
    lines.push("    },");
  }

  if (fm.template === "journal" && fm.journalData) {
    const jd = fm.journalData as Record<string, unknown>;
    lines.push("    journalData: {");
    lines.push(`      body: \`${escapeForTemplate(jd.body as string)}\`,`);
    if (jd.signOff) {
      lines.push(
        `      signOff: "${escapeForDoubleQuote(jd.signOff as string)}",`
      );
    }
    lines.push("    },");
  }

  if (fm.template === "fitness" && fm.fitnessData) {
    const fd = fm.fitnessData as Record<string, unknown>;
    lines.push("    fitnessData: {");
    lines.push(`      type: "${escapeForDoubleQuote(fd.type as string)}",`);
    lines.push(
      `      duration: "${escapeForDoubleQuote(fd.duration as string)}",`
    );
    lines.push(
      `      difficulty: "${escapeForDoubleQuote(fd.difficulty as string)}",`
    );
    lines.push(`      body: \`${escapeForTemplate(fd.body as string)}\`,`);
    if (fd.verdict) {
      lines.push(
        `      verdict: "${escapeForDoubleQuote(fd.verdict as string)}",`
      );
    }
    lines.push("    },");
  }

  if (fm.template === "bookshelf" && fm.bookData) {
    const bd = fm.bookData as Record<string, unknown>;
    lines.push("    bookData: {");
    lines.push(`      author: "${escapeForDoubleQuote(bd.author as string)}",`);
    lines.push(`      rating: ${bd.rating},`);
    lines.push(`      body: \`${escapeForTemplate(bd.body as string)}\`,`);
    if (bd.favoriteQuote) {
      lines.push(
        `      favoriteQuote: "${escapeForDoubleQuote(bd.favoriteQuote as string)}",`
      );
    }
    if (bd.readThisIf) {
      lines.push(
        `      readThisIf: "${escapeForDoubleQuote(bd.readThisIf as string)}",`
      );
    }
    lines.push("    },");
  }

  if (fm.template === "recipe" && fm.recipeData) {
    const rd = fm.recipeData as Record<string, unknown>;
    lines.push("    recipeData: {");
    if (rd.story) {
      lines.push(
        `      story: \`${escapeForTemplate(rd.story as string)}\`,`
      );
    }
    if (rd.prepTime) {
      lines.push(`      prepTime: "${rd.prepTime}",`);
    }
    if (rd.cookTime2) {
      lines.push(`      cookTime2: "${rd.cookTime2}",`);
    }
    if (rd.servings) {
      lines.push(`      servings: "${rd.servings}",`);
    }
    if (rd.difficulty2) {
      lines.push(`      difficulty2: "${rd.difficulty2}",`);
    }
    lines.push(
      `      ingredients: ${stringifyStringArray(rd.ingredients as string[])},`
    );
    lines.push(
      `      steps: ${stringifyStringArray(rd.steps as string[])},`
    );
    if (rd.tips) {
      lines.push(
        `      tips: \`${escapeForTemplate(rd.tips as string)}\`,`
      );
    }
    if (rd.gallery) {
      lines.push(
        `      gallery: ${stringifyGallery(rd.gallery as (string | { url: string; caption?: string })[])},`
      );
    }
    lines.push("    },");
  }

  if (fm.template === "showcase" && fm.showcaseData) {
    const sd = fm.showcaseData as Record<string, unknown>;
    lines.push("    showcaseData: {");
    if (sd.intro) {
      lines.push(`      intro: \`${escapeForTemplate(sd.intro as string)}\`,`);
    }
    const items = sd.items as { name: string; images: string[]; description: string }[];
    lines.push("      items: [");
    for (const item of items) {
      const imgs = item.images.map((img: string) => `"${escapeForDoubleQuote(img)}"`).join(", ");
      lines.push(`        { name: "${escapeForDoubleQuote(item.name)}", images: [${imgs}], description: \`${escapeForTemplate(item.description)}\` },`);
    }
    lines.push("      ],");
    lines.push("    },");
  }

  lines.push("  }");
  return lines.join("\n");
}

function main() {
  const posts = readMarkdownFiles();

  if (posts.length === 0) {
    console.log("No markdown files found in content/. Skipping generation.");
    return;
  }

  const entries = posts.map(buildPostEntry).join(",\n");

  const output = `// Auto-generated by scripts/build-content.ts — do not edit manually
// Edit the markdown files in content/ instead

import type { Post } from "./posts.types";

export const posts: Post[] = [
${entries},
];

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getPostsBySection(section: Post["section"]): Post[] {
  return posts.filter((p) => p.section === section);
}
`;

  fs.writeFileSync(OUTPUT_FILE, output, "utf-8");
  console.log(`Generated ${OUTPUT_FILE} with ${posts.length} posts.`);
}

main();
