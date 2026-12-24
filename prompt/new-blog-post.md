# Prompt: write a new post for byteportal.tech

Copy the block below into your agent, fill in the **TOPIC** section, send. It already knows the stack (zero-build static site, `prompt/template.html`, `index.html` feed) and the house style.

---

## Prompt

You are writing one new post for **byteportal.tech**, a zero-build static blog (plain HTML, Tailwind from CDN, a little vanilla JS). No npm, no build step, no generator.

### Topic

- Subject: `<topic, link, release notes, or a few bullets>`
- Official source link (site or docs): `<the product page or docs URL to take facts and images from>`
- Primary Search Query: `<what a developer types into Google, e.g. "run aws locally", "api gateway vs reverse proxy">`
- Angle I care about: `<why this matters to a working developer, or leave blank>`
- Anything to leave out: `<or leave blank>`

Open the official source link first. Read the docs page, the feature page, and the release notes. Take facts, version numbers, command flags, and images from there. Do not guess. Anything you cannot verify goes in the post as an open question, or is cut.

---

### What makes the post land (reach)

A reader arrives from Google with one question and a finger on the back button. The post wins if it answers that question faster and more honestly than the docs do.

Ranked by impact:

1. **Answer in the first 60 words.** The opening paragraph plus the Quick Summary box must answer the search query without scrolling. Someone who reads only that block should still get their money's worth.
2. **One promise, kept.** The title promises a specific outcome ("run AWS locally, no account"). Every section pays that promise back. Cut anything that does not.
3. **Scannable.** A reader skims on a phone. Short paragraphs, one idea each, a subhead every 150–250 words, and a table or bullet list wherever three or more things are compared.
4. **Specific over general.** Real versions, real flags, real timings, real file names, real error messages. "About 200 ms" beats "very fast". "Fails on Node 18" beats "may have compatibility issues".
5. **Honest limits.** Say where the tool stops, what it costs, and who should not use it. That is the part people screenshot and share.
6. **Shareable lines.** Write two or three sentences worth quoting. A good line travels further than a good post.
7. **Internal links.** Link 1–2 related posts on this site with the reason to click ("if you already self-host, compare it with Dokploy"). It keeps readers on the site and helps search.
8. **A clean close.** FAQ answers for the "People also ask" queries, then one action the reader can do this week.

### Voice - the part that matters most

Write like you are explaining this to a smart friend over coffee.

- Short sentences. One idea each. Average under 20 words. If a sentence needs a comma to breathe, split it.
- Vary the rhythm. Three short sentences, then one longer one. Flat rhythm reads like a manual.
- Simple words. Say "use" not "utilise", "make" not "facilitate", "so" not "consequently".
- Second person. "You write a few lines… you wait." Put the reader in the scene.
- Contractions are fine. "It's", "you'll", "won't". It sounds like a person.
- Concrete before abstract. A real example, a real command, a real number - then the idea behind it.
- Define a term the first time you use it, in the same sentence. Never let jargon stand alone.
- Analogies are welcome if they are one line and accurate (a stand-in, a spare key, a test kitchen).
- No filler openers ("In today's fast-paced world…"), no hype adjectives, no exclamation marks, no "delve", no "landscape", no "game-changer".
- Take a position. Say whether it is worth your time and say why.
- Explain the downside too. Honest posts are the engaging ones.
- Read the draft aloud once. Any sentence you stumble on gets rewritten.

### Shape

1. **Hook** - the friction the reader already feels. Two or three sentences, no throat-clearing. Start inside the problem, not before it.
2. **The short version** - the `#quick-answer` box. 3 bullets: what it is, what it does for you, what it costs or where it stops. Each bullet answers a question, not a category.
3. **Body** - 3–5 `h2` sections. Head each one with a question a reader would actually ask ("What is it really?", "How close is it to the real thing?", "What breaks?"). Answer it in the first sentence, then explain.
4. **Show, don't tell** - one short code block or command, kept to what someone would paste to try it.
   - Tag the language on the `<code>`: `<pre><code class="language-python">…</code></pre>`. The site reads that class to print the label, add the Copy button and colour the syntax. An untagged block just says "Code" and stays plain.
   - Ids that get a proper label: `python`, `bash`, `js`/`javascript`, `ts`, `json`, `html`, `css`, `rust`, `go`, `sql`, `yaml`, `text`.
   - Show the command and the real output. The output is the proof.
5. **Compare, if it is a "vs" or "should I use" post** - a small table (tool, best for, weak spot, cost) beats three paragraphs of prose.
6. **What it is not** - a bullet list of limits. This builds trust.
7. **FAQ** - 2–4 real questions from the search results, answered in 2–3 sentences each.
8. **Takeaway** - one sentence plus one small action the reader can do this week.
9. **Links** - the primary source(s), bare and named.

Length: 700–1000 words. If it runs longer, cut sections, not detail inside them.

---

### Images: use the official ones

Official product screenshots and docs diagrams do more for trust and search than stock art. They show the real UI, which is what the reader came to see.

- **Where to get them:** the official source link from the Topic, the product's press or brand kit, the docs page, the GitHub README, or the release announcement. Prefer a screenshot of the actual feature over a marketing banner.
- **Download, never hotlink.** Save into `assets/images/<year>/<slug>/` with a readable kebab-case name (`docs-deploy-panel.png`, not `Screenshot 2026-12-04 at 13.31.22.png`). Use `.jpg` or `.png` only (avoid `.webp`) so Medium's importer and Blogger load every image cleanly.
- **Check the right to reuse.** Official press assets and docs images are usually fine with credit. If the licence is unclear, do not use the image - draw your own diagram or cut it. A caption credit is attribution, not permission.
- **Size it once.** Resize to at most 1600 px wide, compress under ~200 KB, and record the real pixel size for the `width`/`height` attributes. Don't upscale a blurry capture.
- **Every figure needs three things:** a descriptive `alt` (what the image shows, not "screenshot"), a caption that adds information the image does not already say, and a source credit in the caption.
- **Credit every third-party image twice:** a short line in the caption (`Image: <a href="…">Source</a>`) and the visible `Image credits` line in the article footer, naming and linking each source. The template has the footer block; fill it in or delete it. Never leave it half-filled.
- **Use 2–3 images per post.** At least two must come from the official site, docs, press kit, or GitHub repo. Mix one UI screenshot with one official diagram where possible; a post with two good official images beats one with six decorative ones.

```html
<figure>
  <img src="../../assets/images/2026/<slug>/docs-deploy-panel.png"
       alt="The deploy panel in the official docs, showing the build command and output log"
       width="1200" height="675" loading="lazy" decoding="async">
  <figcaption>The deploy panel from the official docs. Image: <a href="https://example.com/docs">Example docs</a>.</figcaption>
</figure>
```

Footer credit block (inside the existing `<footer>`, after the tags):

```html
<p class="mt-4 font-sans text-xs leading-relaxed text-stone-500 dark:text-stone-400">
  <strong class="font-semibold text-stone-600 dark:text-stone-300">Image credits:</strong>
  Deploy panel from <a href="https://example.com/docs" class="underline underline-offset-2 hover:text-stone-900 dark:hover:text-white">Example docs</a>;
  dashboard screenshot from <a href="https://example.com/" class="underline underline-offset-2 hover:text-stone-900 dark:hover:text-white">Example</a>.
</p>
```

---

### Complete SEO Process (Search Intent Focused, Not Brand Focused)

Every post must be engineered for Google search intent, high organic click-through rates (CTR), and rich social snippets. Do **not** waste title space on brand prefixes or generic naming like `Post Title - byteportal.tech`.

#### 1. Search-Intent Focused Title (`<title>`)
- **Formula:** `[Primary Search Query / Problem Solved] + [Specific Value or Constraint] + [Action Hook]`
- **Length:** 50–60 characters max (prevents truncation in Google SERPs).
- **Rule:** Target what developers actually type in Google ("run aws locally", "api gateway vs reverse proxy", "postgres connection pool exhaustion").
- ❌ **Bad:** `AWS Emulator - byteportal.tech` (Brand-focused, zero search intent)
- ❌ **Bad:** `AWS now runs on your laptop` (Passive, misses key search query terms)
- ✅ **Good:** `Run AWS Locally on Your Laptop with AWS Emulator (No Account Needed)`

#### 2. Search-Intent Meta Description (`<meta name="description">`)
- **Formula:** `[Target search problem solved] + [Exact tools / services / actions] + [Outcome or speed/cost benefit].`
- **Length:** 140–160 characters.
- **Rule:** Active voice, dense information, no marketing fluff ("In this post we explore..."). Answer the search query directly so users know why to click.
- ✅ **Good:** `Run S3, DynamoDB, SQS, and Lambda locally using AWS Emulator. Test AWS SDK calls in milliseconds without an AWS account, cloud deploy, or AWS bill.`

#### 3. Featured Image & Social Cards
- **Specs:** 1200×630 required for the Open Graph card. Store in `assets/images/<year>/<slug>/`.
- **Subject:** the official product screenshot or a clean diagram of the workflow. Text on the card must stay readable at thumbnail size.
- **Image Tags:** Provide explicit `og:image:width`, `og:image:height`, and a descriptive `og:image:alt` that explains the diagram.
- **Open Graph:**
  - `<meta property="og:type" content="article">`
  - `<meta property="og:title" content="[Search-intent title]">`
  - `<meta property="og:description" content="[Search-intent description]">`
  - `<meta property="og:url" content="https://www.byteportal.tech/blogs/<slug>/">`
  - `<meta property="og:site_name" content="byteportal.tech">`
  - `<meta property="og:image" content="https://www.byteportal.tech/assets/images/<year>/<slug>/<file>">`
  - `<meta property="og:image:width" content="1200">`
  - `<meta property="og:image:height" content="630">`
  - `<meta property="og:image:alt" content="[Descriptive caption]">`
  - `<meta property="article:published_time" content="YYYY-MM-DD">`
- **Twitter Card:**
  - `<meta name="twitter:card" content="summary_large_image">`
  - `<meta name="twitter:title" content="[Search-intent title]">`
  - `<meta name="twitter:description" content="[Search-intent description]">`
  - `<meta name="twitter:image" content="https://www.byteportal.tech/assets/images/<year>/<slug>/<file>">`

#### 3a. Third-party Images & Credits
- **Do not hotlink.** Download the image into `assets/images/<year>/<slug>/` and optimize it (WebP/PNG/JPG).
- Prefer official screenshots and docs diagrams from the source link, then your own screenshots, then your own diagrams. A caption credit is attribution, not permission.
- Add a short credit in the caption (`Image: Source`) **and** a visible `Image credits` line in the article footer naming each source and linking to it.
- If the license or reuse right is unclear, cut the image or replace it with your own diagram.

#### 4. Canonical & RSS Auto-Discovery
- `<link rel="canonical" href="https://www.byteportal.tech/blogs/<slug>/">`
- `<link rel="alternate" type="application/rss+xml" title="byteportal.tech" href="/feed.xml">`

#### 5. Schema.org JSON-LD Structured Data
Include valid `BlogPosting` schema in `<head>` so Google generates rich search snippets:
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "[Search-intent title]",
  "description": "[Search-intent description]",
  "image": "https://www.byteportal.tech/assets/images/<year>/<slug>/<file>",
  "datePublished": "YYYY-MM-DD",
  "dateModified": "YYYY-MM-DD",
  "author": {
    "@type": "Person",
    "name": "Your Name"
  },
  "publisher": {
    "@type": "Organization",
    "name": "byteportal.tech",
    "logo": {
      "@type": "ImageObject",
      "url": "https://www.byteportal.tech/assets/Byte-Portal-Logo.svg"
    }
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://www.byteportal.tech/blogs/<slug>/"
  }
}
</script>
```

---

### Files to touch

0. Download the official images first, resize and compress them into `assets/images/<year>/<slug>/`, and note each source URL for the caption and footer credits.
1. `mkdir -p blogs/<slug> && cp prompt/template.html blogs/<slug>/index.html` - the folder name **is** the URL (`/blogs/<slug>/`), so keep it short and readable. No date in the folder; the `<time>` tag carries it.
2. In `blogs/<slug>/index.html`, update **every** SEO field:
   - `<meta name="robots" content="index, follow">` (template defaults to `noindex, nofollow` to prevent indexing draft files)
   - `<title>` (search-intent focused, 50-60 chars)
   - `meta[name=description]` (140-160 chars)
   - `link[rel=canonical]` (`https://www.byteportal.tech/blogs/<slug>/`)
   - `og:title`, `og:description`, `og:url`, `og:image`, `og:image:width`, `og:image:height`, `og:image:alt`, `article:published_time`
   - `article:tag` (one per line, e.g. `<meta property="article:tag" content="Tag">`)
   - `twitter:title`, `twitter:description`, `twitter:image`
   - Schema.org JSON-LD snippet (include `"keywords": ["Tag 1", "Tag 2"]`)
   - The visible tags in `<header>` and article `<footer>`
   - The visible `<time datetime="YYYY-MM-DD">` plus its text.
3. Write the article body inside the existing `<div class="prose …">`. Fill the `#quick-answer` box, replace the placeholder figure with a credited official image, and fill or delete the footer `Image credits` block. Keep the header, footer and theme script otherwise untouched.
4. In `index.html`, add one `<li>` as the **first** child of `<ol id="post-feed">`, matching the existing entry exactly: `href="./blogs/<slug>/"`, `<time>`, tag pills, `h2` title, and a one-sentence summary that reads like the post's hook. Tags in the feed automatically work with the search bar.
5. In `feed.xml`, add the new `<item>` at the top of the RSS feed:
   ```xml
   <item>
     <title>[Search-intent title]</title>
     <link>https://www.byteportal.tech/blogs/<slug>/</link>
     <guid isPermaLink="true">https://www.byteportal.tech/blogs/<slug>/</guid>
     <pubDate>Day, DD Mon YYYY 00:00:00 +0000</pubDate>
     <description>[Search-intent description]</description>
   </item>
   ```
6. In `sitemap.xml`, add the new `<url>` entry:
   ```xml
   <url>
     <loc>https://www.byteportal.tech/blogs/<slug>/</loc>
     <lastmod>YYYY-MM-DD</lastmod>
     <changefreq>monthly</changefreq>
     <priority>0.8</priority>
   </url>
   ```
7. In `llms.txt`, add a one-line bullet under `## Core Articles` with title, URL, and dense summary so AI engines (ChatGPT, Gemini, Claude) discover and cite the post.
8. Read time: count words, assume ~200 words per minute, round up. Update the `· N min read` line. If you moved an existing post, add a permanent redirect in `vercel.json`.
9. Once the post HTML is final, generate the Blogger import file:
   ```bash
   python scripts/export_blogger.py <slug>
   ```
   This writes `blogger-exports/<slug>.xml` with absolute image URLs, the post title and tags as Blogger labels, and a canonical attribution link back to `https://www.byteportal.tech/blogs/<slug>/`. Commit it with the post.

---

### Before you say done

- [ ] The first 60 words answer the search query; a skimmer still gets the answer.
- [ ] Title is search-intent focused (50-60 chars), not brand-first.
- [ ] Meta description is 140-160 chars and answers search query directly.
- [ ] Every `h2` is a question the reader would ask, and the first sentence answers it.
- [ ] Canonical URL and OG URL end in `https://www.byteportal.tech/blogs/<slug>/`.
- [ ] Open Graph & Twitter Card tags have real titles, descriptions, and a real 1200x630 image.
- [ ] Schema.org JSON-LD `BlogPosting` block has valid syntax and URLs.
- [ ] 2–3 images are used, at least two downloaded from official sources, with credits in the caption and footer.
- [ ] Images exist at the paths used; `width`/`height` match real pixel size; captions and alt text are plain English.
- [ ] Official site/docs images are downloaded locally, not hotlinked, and credited in the caption **and** the footer `Image credits` line.
- [ ] `Image credits` block is either fully filled or removed - no placeholder text left.
- [ ] Every code block carries a `language-*` class, the language shown in its header bar is the real one, and the output is real.
- [ ] Added entry to `index.html` feed and new `<item>` to `feed.xml`.
- [ ] Internal links point to 1–2 related posts that exist.
- [ ] Blogger export exists at `blogger-exports/<slug>.xml` (run `python scripts/export_blogger.py <slug>` after the post HTML is final).
- [ ] Rendered check: `python -m http.server 8000`, open post and homepage, verify SEO tags in page source (`Ctrl+U`), and confirm images load at both widths.

Report back in three lines: the file created, the images used and their credits, and anything you could not verify.
