# Love, Avocado & Sunsets

A personal blog built with Next.js, Tailwind CSS, and Framer Motion.

## Adding a New Post

1. Pick a template from `content/_templates/` that matches your post type
2. Copy it into the right section folder and rename it:
   ```
   content/
     travel/       → Off the Map
     lifestyle/    → Soil & Studio
     cooking/      → Tried & Tasted
     thoughts/     → Sweat & Soul
   ```
3. Fill in the frontmatter (title, date, images, etc.) and write your content
4. Run `npm run dev` — the site picks it up automatically

The filename becomes the URL. `bali-rice-terraces.md` → `yoursite.com/post/bali-rice-terraces`

### Templates

| Template | Use for | Key fields |
|----------|---------|------------|
| `travel` | Trip stories | route, bestBits, theStay, packThis, theWallet, gallery |
| `studio` | Creative projects | story, process photos, supplies, gallery |
| `recipe` | Cooking & skincare | story, ingredients, steps, tips, gallery |
| `journal` | Reflections & thoughts | body, signOff |
| `fitness` | Workouts & wellness | type, duration, difficulty, body, verdict |
| `bookshelf` | Book reviews | author, rating, body, favoriteQuote, readThisIf |
| `showcase` | Designs & collections | intro, items (name, images, description) |

### Adding Photos

**Option A — External URLs**: Use Unsplash or any image URL directly in the markdown.

**Option B — Your own photos** (recommended):
1. Create a folder: `public/images/your-post-slug/`
2. Drop your photos in there (e.g. `hero.jpg`, `gallery-1.jpg`, etc.)
3. Reference them in your markdown as `/images/your-post-slug/hero.jpg`

Example folder structure:
```
public/
  images/
    bali-trip/
      hero.jpg
      sunset.jpg
      temple.jpg
    my-tote-bag/
      front.jpg
      back.jpg
      detail.jpg
```

### Inline Photos

Add photos anywhere inside your text using:
```
[img:https://your-photo-url.jpg]
```

For side-by-side photos:
```
[img:https://photo1.jpg|https://photo2.jpg]
```

## Development

```bash
npm run dev       # starts dev server (auto-generates posts)
npm run build     # production build
npm run content   # manually regenerate posts from markdown
```

## How It Works

Markdown files in `content/` are the source of truth. A build script (`scripts/build-content.ts`) reads them and generates `src/data/posts.generated.ts`, which the site imports. This runs automatically before `dev` and `build`.

## Tech Stack

- Next.js 16 (App Router)
- Tailwind CSS v4
- Framer Motion
- TypeScript
