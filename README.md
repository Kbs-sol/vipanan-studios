# Vipanan Studios — Landing Page

## Project Overview
- **Name**: Vipanan Studios (webapp)
- **Goal**: Simple, brutalist-minimal single-page landing site for Vipanan Studios — a creative growth studio in Hyderabad. "Meaning Before Marketing."
- **Design reference**: intru.in / blurong.com — heavy rules/borders, off-white paper + deep ink navy, big Archivo Black type, marquee, scroll reveals. No overbuilding.

## URLs
- **Sandbox preview**: https://3000-i3rsfdnh44fzayc7awsza-dfc00ec5.sandbox.novita.ai
- **Production**: (not deployed yet)

## Currently Completed Features
- Hero with web-optimized brand logo (transparent PNG derived from business card artwork), tagline, est. 2026 meta strip
- Ink marquee strip (Research · Branding · Content Production · Performance Marketing)
- Studio section — brand intro copy from Notion page
- Services section — 3 packages (Starter / Growth / Pro) with full service lists, **no prices shown**
- Per-package "Enquire ↗" buttons → pre-filled `mailto:` templates to `hello.vipananstudio@gmail.com` (subject + body auto-filled per package)
- Contact section: email (pre-filled general enquiry), tap-to-call `tel:+916304544517`, studio location (Hyderabad, Telangana)
- GA4 + Microsoft Clarity snippets hard-coded in one place, plus CTA click event tracking
- Scroll-reveal animations, reduced-motion support, fully responsive

## Analytics Configuration (ACTION NEEDED)
Edit **`src/index.tsx`** — near the top, one clearly marked block:
```ts
const GA4_MEASUREMENT_ID = 'G-XXXXXXXXXX'   // <-- paste your GA4 Measurement ID
const CLARITY_PROJECT_ID = 'XXXXXXXXXX'     // <-- paste your Clarity Project ID
```
Rebuild after editing (`npm run build`). CTA clicks fire events: `enquiry_header`, `enquiry_starter`, `enquiry_growth`, `enquiry_pro`, `enquiry_contact`, `call_contact`.

## Functional Entry URIs
| Path | Description |
|---|---|
| `/` | Full landing page (hero, studio, services, contact) |
| `/static/logo_full_ink.png` | Web-optimized logo (ink on transparent) |
| `/static/logo_full_white.png` | White logo for dark sections |
| `/static/site.css` | Styles |
| `/static/site.js` | Scroll reveal + analytics event tracking |

## Data Architecture
- Static content only — no database or storage needed. All contact actions are `mailto:` / `tel:` links.

## Brand Tokens
- Ink: `#14192A` (sampled from logo) · Paper: `#F7F6F2` (card stock)
- Type: Archivo Black (display) + Archivo (body)

## Features Not Yet Implemented
- Featured projects / case studies (Notion page had empty placeholders — omitted intentionally)
- Production deployment to Cloudflare Pages

## Recommended Next Steps
1. Paste real GA4 + Clarity IDs in `src/index.tsx`, rebuild
2. Deploy to Cloudflare Pages
3. Add case-study section when project material exists

## Deployment
- **Platform**: Cloudflare Pages (Hono + Vite)
- **Status**: ✅ Running in sandbox (PM2 + wrangler pages dev)
- **Tech Stack**: Hono + TypeScript + vanilla CSS/JS (no frameworks, no CDN bloat)
- **Last Updated**: 2026-08-21
