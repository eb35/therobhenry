---
name: new-blog-post
description: >-
  Use this skill when the user asks to create, draft, or scaffold a new blog post
  for therobhenry.com, including creating the git branch, dashed post folder with
  index.md, frontmatter, consistent cartoon hero image, and build verification.
---

# New Blog Post Workflow

Follow this procedure whenever creating a new blog post for **therobhenry.com**.

## 1. Create a Feature Branch

`main` is protected — never commit directly to `main` (see [docs/WORKFLOW.md](../../../docs/WORKFLOW.md)).

1. Check `git status` and make sure you are branching cleanly from up-to-date `main` (unless the user explicitly asks to build on the current branch).
2. Create a branch named `blog/<slug>`, where `<slug>` is the lowercase, hyphen-separated (kebab-case) post name — e.g. `blog/my-new-post`.

## 2. Gather Details & Pick the Slug

If the user has not already supplied the topic, notes, or draft text, briefly ask for:
- The topic or rough notes/outline (never fabricate personal stories or links).
- Any specific title, date, or scene idea for the hero image.

Turn the title into a concise kebab-case folder slug (lowercase letters, numbers, and hyphens only), e.g. `Hello Again` → `hello-again`.

## 3. Create the Post Folder and `index.md`

Create `src/content/blog/<slug>/index.md` (the folder name becomes `/blog/<slug>`).

### Frontmatter

Match the schema in [src/content.config.ts](../../../src/content.config.ts):

```yaml
---
title: 'Post Title'
description: 'One-line summary for SEO and post listings'
pubDate: 'Mmm DD YYYY'
heroImage: './hero.png'
---
```

- Use the current date in `'Mmm DD YYYY'` format (e.g. `'Jan 01 2027'`) unless the user specifies another date.
- Escape single quotes inside single-quoted YAML strings (e.g. `isn''t`), or use double quotes.
- Colocate any extra post images inside `src/content/blog/<slug>/` and reference them with relative paths (do not place post-specific images in `src/assets/`).

### Writing Voice & Links

Match the existing posts in `src/content/blog/`:
- Practical, conversational, first-person, and concise ("learning in public").
- Short paragraphs, plain language, and direct links to tools/articles mentioned.
- Avoid fluff, corporate phrasing, or filler conclusions.
- **External links:** Open links outside the blog (including subdomains like `hypernaut.therobhenry.com` and third-party sites) in a new tab using `<a href="https://..." target="_blank" rel="noopener noreferrer">Label</a>`. Use standard Markdown links (`[label](/blog/...)`) for internal blog links.

## 4. Generate a Consistent Hero Image

Unless the user asks to skip or provide their own image, generate `src/content/blog/<slug>/hero.png` using the `image-generator` subagent so it matches the blog's established cartoon style.

### Reference Images to Pass

Always include the bundled character references in this skill's `resources/` folder:
- [gemini-modified.png](./resources/gemini-modified.png) — primary colored character sheet (Rob in his royal blue pullover hoodie, short brown hair with small spiky top tuft, trimmed brown beard, and distinctive blue-outlined round eyes, nose, forehead lines, and smile).
- [original-base.png](./resources/original-base.png) — original blue-line drawing for facial proportions and personality.

Also pass 1–2 existing blog hero images as scene-style references (for example, `src/content/blog/two-month-hiatus/hero.png` and `src/content/blog/wannabe-carpenter/hero.png`).

### Hero Image Brief Guidelines

- **Aspect ratio:** Ask `image-generator` for its widest landscape framing (`16:9`) with breathing room at the top and bottom so it can be cleanly cropped to exact **2:1** (matching `BlogPost.astro`'s `1020×510` hero layout).
- **Art style:** Clean 2D hand-drawn cartoon illustration with crisp dark ink outlines, flat-to-soft-cel shading, and warm cozy lighting matching the reference heroes.
- **Character consistency:** Keep cartoon Rob recognizable from `gemini-modified.png` (wearing his royal blue pullover hoodie unless the scene specifically calls for something else), posed naturally in a scene tailored to the post's subject.
- **Clean output:** Avoid illegible/garbled background text, logos, watermarks, or corner sparkles.
- **Copy, crop to 2:1, and save:** `image-generator` writes a `.jpg` to the artifact directory and has no shell tools to move or crop files. Inspect the generated image, then crop it to exact `2:1` (`width × width/2`) and save as `src/content/blog/<slug>/hero.png` using ImageMagick `convert` — e.g.:
  ```sh
  convert <generated.jpg> -crop <W>x<W/2>+0+<offsetY> +repage src/content/blog/<slug>/hero.png
  ```
  Choose `<offsetY>` based on the composition (typically biased slightly toward the top so Rob's head isn't clipped). Re-read the final `hero.png` to verify framing before running the build.

## 5. Verify

1. Run `npm run build` to confirm frontmatter schema validation, image processing, and the Astro production build succeed with zero errors.
2. Let the user know the post is ready to preview locally (`npm run dev` → `/blog`, `/blog/<slug>`, and `/rss.xml`) before committing, pushing, and opening a PR to `main`.
