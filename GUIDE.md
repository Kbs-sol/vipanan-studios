# Vipanan Studios — System Literacy & Deployment Guide

> Everything you need to understand, edit, run, and deploy this codebase — written for a non-developer / first-time maintainer.

---

## 1. What This Is

A **single-page landing website** for Vipanan Studios, built with:

| Layer | Technology | Why |
|---|---|---|
| Backend / routing | [Hono](https://hono.dev) (TypeScript) | Ultra-light web framework built for Cloudflare's edge |
| Build tool | [Vite](https://vitejs.dev) | Compiles TypeScript → a single Cloudflare worker file |
| Hosting target | Cloudflare Pages | Free, global CDN, zero servers to manage |
| Styling | Plain hand-written CSS (`public/static/site.css`) | No frameworks, no bloat — brutalist by design |
| Interactivity | Plain JavaScript (`public/static/site.js`) | Scroll reveals + analytics click events only |

There is **no database, no login, no server state**. Contact actions are `mailto:` (pre-filled email) and `tel:` (tap-to-call) links. This means: nothing to maintain, nothing to break, nothing to pay for.

---

## 2. Repository Map — What Every File Does

```
webapp/
├── src/
│   └── index.tsx            ★ THE ENTIRE WEBSITE lives here.
│                              - All HTML for the page (hero, studio, services, contact)
│                              - Analytics IDs (GA4 + Clarity) — top of file
│                              - Email / phone constants — top of file
│                              - mailto: template builders (per-package enquiry emails)
│
├── public/static/
│   ├── site.css             ★ All styles. Brand colors are CSS variables at the top:
│   │                          --ink: #14192A   (deep navy from logo)
│   │                          --paper: #F7F6F2 (off-white card stock)
│   ├── site.js                Scroll-reveal animation + GA4/Clarity click tracking
│   ├── logo_full_ink.png      Web-optimized transparent logo (dark on light)
│   └── logo_full_white.png    White logo version (used in dark footer)
│
├── assets_src/
│   └── logo_clean.png         Original source logo (kept for reference, not served)
│
├── vite.config.ts             Build configuration (don't touch unless you know Vite)
├── wrangler.jsonc             Cloudflare configuration (project name, output dir)
├── package.json               Dependencies + npm scripts
├── ecosystem.config.cjs       PM2 config (local sandbox dev only — ignored by Cloudflare)
├── tsconfig.json              TypeScript settings (don't touch)
├── README.md                  Project overview
└── GUIDE.md                   ← you are here
```

**Golden rule:** 95% of edits you'll ever want happen in just two files:
- `src/index.tsx` → text, content, links, analytics IDs
- `public/static/site.css` → colors, spacing, fonts

---

## 3. The Things You'll Actually Want to Change

### 3.1 Paste your GA4 + Microsoft Clarity IDs  ← DO THIS FIRST
Open `src/index.tsx`. Near the top you'll see one clearly-marked block:

```ts
// ============================================================
// ANALYTICS CONFIGURATION — paste your IDs here (single place)
// ============================================================
const GA4_MEASUREMENT_ID = 'G-XXXXXXXXXX'   // ← your GA4 Measurement ID
const CLARITY_PROJECT_ID = 'XXXXXXXXXX'     // ← your Clarity Project ID
```

- **GA4 ID**: Google Analytics → Admin → Data Streams → your web stream → "Measurement ID" (looks like `G-ABC123XYZ`)
- **Clarity ID**: clarity.microsoft.com → your project → Settings → "Project ID" (10-char string)

Commit + push the change; Cloudflare redeploys automatically (see §5).

**Events already wired for you** — these appear in GA4 (Events) and Clarity (Filters → Events) once IDs are live:

| Event name | Fires when a visitor clicks… |
|---|---|
| `enquiry_header` | "Enquire ↗" in the top bar |
| `enquiry_starter` | Starter package enquire button |
| `enquiry_growth` | Growth package enquire button |
| `enquiry_pro` | Pro package enquire button |
| `enquiry_contact` | Email row in the Contact section |
| `call_contact` | Phone row (tap-to-call) |

### 3.2 Change email / phone
Top of `src/index.tsx`:
```ts
const EMAIL = 'hello.vipananstudio@gmail.com'
const PHONE_DISPLAY = '+91 63045 44517'
const PHONE_TEL = '+916304544517'   // no spaces — used in the tel: link
```

### 3.3 Edit the pre-filled enquiry email templates
Same file — the `enquiry()` and `generalEnquiry()` functions build the subject + body. `\n` = new line. Text is URL-encoded automatically; just edit the plain sentences.

### 3.4 Edit package contents / add or remove a package
Search `src/index.tsx` for `id="plan-starter"` — each package is one `<article class="plan">` block. Copy/paste a block to add a fourth package. Prices are intentionally **never displayed**; keep it that way per brand decision.

### 3.5 Change colors or fonts
Top of `public/static/site.css`:
```css
:root {
  --ink: #14192a;     /* all dark elements */
  --paper: #f7f6f2;   /* all light backgrounds */
}
```
Fonts are Google Fonts (`Archivo` + `Archivo Black`), loaded in the `<head>` inside `src/index.tsx`.

### 3.6 Swap the logo
Replace `public/static/logo_full_ink.png` (dark) and `public/static/logo_full_white.png` (white) with same-named files. Transparent PNGs, roughly 2:1 width:height ratio work best.

---

## 4. Running Locally (optional, for testing before deploy)

Requires **Node.js 18+** installed.

```bash
git clone <this-repo-url>
cd <repo-folder>
npm install          # download dependencies (once)
npm run build        # compile the site into dist/
npx wrangler pages dev dist --port 3000
# → open http://localhost:3000
```

Every time you edit `src/index.tsx`, re-run `npm run build` (static files in `public/` don't need a rebuild during `pages dev`, but the deploy always rebuilds everything anyway).

---

## 5. Deploying with Cloudflare Pages (Git integration) ★ your plan

You said you'll connect this repo to Cloudflare yourself — here are the **exact settings**:

1. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
2. Authorize GitHub, pick this repository, branch **`main`**
3. Build configuration:

| Setting | Value |
|---|---|
| Framework preset | **None** |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | *(leave empty)* |
| Environment variables | *(none needed)* |

4. Click **Save and Deploy**. First build takes ~1–2 minutes.
5. You get a `*.pages.dev` URL. Add a custom domain under the project's **Custom domains** tab (Cloudflare walks you through DNS).

**From then on: every `git push` to `main` = automatic redeploy.** That's the whole pipeline.

### Verifying a deploy
- Cloudflare Pages project → **Deployments** tab shows build logs and status.
- If a build fails, 99% of the time it's a TypeScript syntax error in `src/index.tsx` — the log will show the line number.

---

## 6. Day-to-Day Edit Workflow (the whole loop)

```bash
# 1. get latest
git pull

# 2. edit files (src/index.tsx or public/static/site.css)

# 3. sanity-check the build compiles
npm run build

# 4. ship it
git add -A
git commit -m "Update services copy"
git push
# → Cloudflare auto-deploys in ~1 minute
```

You can also edit files directly on github.com (pencil icon) — committing there triggers the same auto-deploy.

---

## 7. Design System Cheat-Sheet

| Token | Value | Used for |
|---|---|---|
| Ink | `#14192A` | Text, borders, dark sections, marquee |
| Paper | `#F7F6F2` | Page background, text on dark |
| Display font | Archivo Black | Headlines, package names, CTAs |
| Body font | Archivo (400/500/600) | Paragraphs, labels, nav |
| Border weight | `2px solid var(--ink)` | Every rule/box — the brutalist signature |
| Case | UPPERCASE + letter-spacing | Labels, nav, headlines |

Design references: **intru.in**, **blurong.com** — heavy rules, high contrast, generous whitespace, minimal motion (scroll reveal + marquee only). If adding anything new, keep it inside this system: 2px ink borders, two colors only, uppercase labels.

Accessibility built in: semantic HTML5 landmarks, `prefers-reduced-motion` support, focusable CTAs, alt text on logos.

---

## 8. Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| Cloudflare build fails | Syntax error in `index.tsx` | Read build log line number; fix; push again |
| Analytics shows nothing | Placeholder IDs still in place | §3.1 — paste real IDs, push |
| Console 400 error from `googletagmanager` | Same as above | Same fix |
| Logo looks blurry | Replaced with low-res image | Use a PNG ≥ 700px wide, transparent |
| Email button does nothing on desktop | Visitor has no mail app configured | Normal — works on phones and configured desktops; the address is also visible as text |
| Fonts not loading | Google Fonts blocked in a region/network | Rare; site falls back to system sans-serif gracefully |

---

## 9. Costs & Limits (for planning)

- **Cloudflare Pages free tier**: 500 builds/month, unlimited bandwidth & requests — a static landing page will never hit these limits.
- **GA4**: free. **Clarity**: free.
- Total running cost of this site: **₹0/month** (plus your domain registration).

---

*Vipanan Studios — Meaning Before Marketing. Est. 2026, Hyderabad.*
