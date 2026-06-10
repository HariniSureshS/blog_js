import fs from "fs";
import path from "path";
import { posts } from "../src/data/posts";

const CONTENT_DIR = path.join(process.cwd(), "content");

function toYamlValue(value: unknown, indent: number = 0): string {
  const prefix = "  ".repeat(indent);

  if (typeof value === "string") {
    if (value.includes("\n")) {
      const lines = value.split("\n").map((l) => prefix + "  " + l);
      return "|\n" + lines.join("\n");
    }
    if (
      value.includes('"') ||
      value.includes(":") ||
      value.includes("#") ||
      value.includes("'") ||
      value.includes("{") ||
      value.includes("}") ||
      value.includes("[") ||
      value.includes("]") ||
      value.includes(",") ||
      value.includes("&") ||
      value.includes("*") ||
      value.includes("!") ||
      value.includes("|") ||
      value.includes(">") ||
      value.includes("%") ||
      value.includes("@") ||
      value.includes("`")
    ) {
      const escaped = value.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
      return `"${escaped}"`;
    }
    return `"${value}"`;
  }
  if (typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }
  return `"${String(value)}"`;
}

function buildFrontmatter(post: (typeof posts)[0]): string {
  const lines: string[] = ["---"];

  lines.push(`title: ${toYamlValue(post.title)}`);
  lines.push(`excerpt: ${toYamlValue(post.excerpt)}`);
  lines.push(`category: ${toYamlValue(post.category)}`);
  lines.push(`date: ${toYamlValue(post.date)}`);
  lines.push(`readTime: ${toYamlValue(post.readTime)}`);
  lines.push(`image: "${post.image}"`);
  lines.push(`color: "${post.color}"`);

  if (post.tags && post.tags.length > 0) {
    lines.push(`tags: [${post.tags.map((t) => `"${t}"`).join(", ")}]`);
  }
  if (post.difficulty) {
    lines.push(`difficulty: "${post.difficulty}"`);
  }
  if (post.cookTime) {
    lines.push(`cookTime: "${post.cookTime}"`);
  }
  if (post.mood) {
    lines.push(`mood: "${post.mood}"`);
  }
  if (post.template) {
    lines.push(`template: "${post.template}"`);
  }

  // Template-specific data
  if (post.template === "travel" && post.travelData) {
    const td = post.travelData;
    lines.push("");
    lines.push("travelData:");
    lines.push(`  route: ${toYamlValue(td.route, 1)}`);
    lines.push(`  bestBits: ${toYamlValue(td.bestBits, 1)}`);
    if (td.theStay) {
      lines.push(`  theStay: ${toYamlValue(td.theStay, 1)}`);
    }
    lines.push(`  packThis: ${toYamlValue(td.packThis, 1)}`);
    lines.push(`  theWallet: ${toYamlValue(td.theWallet, 1)}`);
    lines.push("  gallery:");
    for (const item of td.gallery) {
      if (typeof item === "string") {
        lines.push(`    - "${item}"`);
      } else {
        lines.push(`    - url: "${item.url}"`);
        lines.push(`      caption: ${toYamlValue(item.caption)}`);
      }
    }
  }

  if (post.template === "studio" && post.studioData) {
    const sd = post.studioData;
    lines.push("");
    lines.push("studioData:");
    if (sd.backgroundImage) {
      lines.push(`  backgroundImage: "${sd.backgroundImage}"`);
    }
    if (sd.story) {
      lines.push(`  story: ${toYamlValue(sd.story, 1)}`);
    }
    if (sd.process && sd.process.length > 0) {
      lines.push("  process:");
      for (const item of sd.process) {
        if (typeof item === "string") {
          lines.push(`    - "${item}"`);
        } else {
          lines.push(`    - url: "${item.url}"`);
          if (item.caption) {
            lines.push(`      caption: ${toYamlValue(item.caption)}`);
          }
        }
      }
    }
    if (sd.supplies && sd.supplies.length > 0) {
      lines.push("  supplies:");
      for (const item of sd.supplies) {
        lines.push(`    - name: ${toYamlValue(item.name)}`);
        if (item.link) {
          lines.push(`      link: "${item.link}"`);
        }
      }
    }
    if (sd.gallery && sd.gallery.length > 0) {
      lines.push("  gallery:");
      for (const item of sd.gallery) {
        if (typeof item === "string") {
          lines.push(`    - "${item}"`);
        } else {
          lines.push(`    - url: "${item.url}"`);
          if (item.caption) {
            lines.push(`      caption: ${toYamlValue(item.caption)}`);
          }
        }
      }
    }
  }

  if (post.template === "journal" && post.journalData) {
    const jd = post.journalData;
    lines.push("");
    lines.push("journalData:");
    lines.push(`  body: ${toYamlValue(jd.body, 1)}`);
    if (jd.signOff) {
      lines.push(`  signOff: ${toYamlValue(jd.signOff)}`);
    }
  }

  if (post.template === "fitness" && post.fitnessData) {
    const fd = post.fitnessData;
    lines.push("");
    lines.push("fitnessData:");
    lines.push(`  type: ${toYamlValue(fd.type)}`);
    lines.push(`  duration: ${toYamlValue(fd.duration)}`);
    lines.push(`  difficulty: ${toYamlValue(fd.difficulty)}`);
    lines.push(`  body: ${toYamlValue(fd.body, 1)}`);
    if (fd.verdict) {
      lines.push(`  verdict: ${toYamlValue(fd.verdict)}`);
    }
  }

  if (post.template === "bookshelf" && post.bookData) {
    const bd = post.bookData;
    lines.push("");
    lines.push("bookData:");
    lines.push(`  author: ${toYamlValue(bd.author)}`);
    lines.push(`  rating: ${bd.rating}`);
    lines.push(`  body: ${toYamlValue(bd.body, 1)}`);
    if (bd.favoriteQuote) {
      lines.push(`  favoriteQuote: ${toYamlValue(bd.favoriteQuote)}`);
    }
    if (bd.readThisIf) {
      lines.push(`  readThisIf: ${toYamlValue(bd.readThisIf)}`);
    }
  }

  if (post.template === "recipe" && post.recipeData) {
    const rd = post.recipeData;
    lines.push("");
    lines.push("recipeData:");
    if (rd.story) {
      lines.push(`  story: ${toYamlValue(rd.story, 1)}`);
    }
    if (rd.prepTime) {
      lines.push(`  prepTime: "${rd.prepTime}"`);
    }
    if (rd.cookTime2) {
      lines.push(`  cookTime2: "${rd.cookTime2}"`);
    }
    if (rd.servings) {
      lines.push(`  servings: "${rd.servings}"`);
    }
    if (rd.difficulty2) {
      lines.push(`  difficulty2: "${rd.difficulty2}"`);
    }
    lines.push("  ingredients:");
    for (const item of rd.ingredients) {
      lines.push(`    - ${toYamlValue(item)}`);
    }
    lines.push("  steps:");
    for (const item of rd.steps) {
      lines.push(`    - ${toYamlValue(item)}`);
    }
    if (rd.tips) {
      lines.push(`  tips: ${toYamlValue(rd.tips, 1)}`);
    }
    if (rd.gallery && rd.gallery.length > 0) {
      lines.push("  gallery:");
      for (const item of rd.gallery) {
        if (typeof item === "string") {
          lines.push(`    - "${item}"`);
        } else {
          lines.push(`    - url: "${item.url}"`);
          if (item.caption) {
            lines.push(`      caption: ${toYamlValue(item.caption)}`);
          }
        }
      }
    }
  }

  lines.push("---");
  return lines.join("\n");
}

function main() {
  let count = 0;

  for (const post of posts) {
    const frontmatter = buildFrontmatter(post);
    const markdown = frontmatter + "\n\n" + post.content + "\n";
    const filePath = path.join(CONTENT_DIR, post.section, `${post.slug}.md`);

    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, markdown, "utf-8");
    count++;
    console.log(`  Created: content/${post.section}/${post.slug}.md`);
  }

  console.log(`\nMigrated ${count} posts to markdown files.`);
}

main();
