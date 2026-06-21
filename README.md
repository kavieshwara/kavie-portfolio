# Kavie — Portfolio

Modern, dark-themed, animated portfolio for **Kavieshwara M (Kavie)** — Founder of Optify AI, AI Automation Developer.

> _"I build AI automation systems that save businesses 20+ hours a week."_

Built with **Next.js 14 (App Router)**, **Tailwind CSS**, **Framer Motion**, and **React Three Fiber + drei** (hero 3D only, lazy-loaded).

---

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
```

Build & run production:

```bash
npm run build
npm start
```

Requires **Node 18.18+** (developed on Node 20+).

---

## What's inside

```
.
├── app/
│   ├── layout.tsx          # Root layout, fonts, SEO/OG metadata, theme color
│   ├── page.tsx            # Section composition
│   ├── loading.tsx         # Route-level loader
│   ├── globals.css         # Design system, glass cards, scrollbar, utilities
│   ├── api/contact/route.ts# Contact form handler (Formspree / Resend / log)
│   ├── sitemap.ts          # /sitemap.xml
│   └── robots.ts           # /robots.txt
├── components/
│   ├── Navbar.tsx          # Blur-on-scroll sticky nav + mobile menu
│   ├── Hero.tsx            # Staggered headline + profile ring + 3D canvas
│   ├── three/HeroScene.tsx # R3F: floating icosahedron + particle field
│   ├── Services.tsx        # 6 glass cards, hover glow
│   ├── Projects.tsx        # Alternating case studies, tech pills, expand
│   ├── Process.tsx         # 4-step timeline, scroll line-draw
│   ├── Pricing.tsx         # AI Voice Agent / Custom toggle
│   ├── Contact.tsx         # WhatsApp + email + working form
│   ├── Footer.tsx          # Brand, nav, socials
│   ├── SectionHeading.tsx  # Shared eyebrow/title/description
│   └── Reveal.tsx          # Shared Framer Motion primitives
├── lib/
│   ├── site.ts             # ← All contact info & links in ONE place
│   ├── data.ts             # Services, projects, process steps
│   └── utils.ts            # cn() classname helper
├── public/
│   ├── profile.jpg         # Profile photo
│   ├── favicon.svg         # Gradient "K" mark
│   └── site.webmanifest
└── …config (tailwind, tsconfig, next.config, postcss, eslint)
```

---

## Update your details

Everything contact-related lives in **`lib/site.ts`** — change it once, it updates everywhere:

```ts
export const site = {
  email: "kavieshwara.web@gmail.com",
  whatsappNumber: "9487845502",
  phone: "9025929032",
  // …
};
```

Service, project, and process content lives in **`lib/data.ts`**.

---

## Contact form delivery

`/api/contact` validates input and returns success out of the box (logs server-side). To actually deliver messages, set **one** env var in `.env.local`:

**Option A — Formspree (simplest):**
```bash
FORMSPREE_ENDPOINT=https://formspree.io/f/yourid
```

**Option B — Resend:**
```bash
RESEND_API_KEY=re_xxxxxxxxxxxx
```

If neither is set, the form still works (returns 200) but messages only appear in server logs.

---

## Design system

| Token | Value | Use |
|---|---|---|
| Background | `#0a0a0a` (near-black) | Page base |
| Cyan accent | `#00f0ff` | CTAs, glows, highlights |
| Violet accent | `#7c3aed` | Secondary accents |
| Headings | Space Grotesk | `font-display` |
| Body | Inter | `font-sans` |

- Glassmorphism cards (`.glass-card`), animated gradient border on hover (`.glow-border`)
- All transitions **200–400ms** (snappy, never laggy)
- Accent colors used **sparly** — only for CTAs/glows/highlights
- Full `prefers-reduced-motion` support

---

## Performance notes

- The **React Three Fiber canvas is lazy-loaded** (`next/dynamic`, `ssr: false`) so it never blocks first paint
- 3D lives **only in the hero** — no other section uses WebGL
- Fonts loaded via `next/font` (self-hosted, no layout shift)
- All images are local (`/profile.jpg`, `/favicon.svg`)

---

## Deploy to Vercel

1. Push this folder to a GitHub repo
2. Import at [vercel.com/new](https://vercel.com/new) — it auto-detects Next.js
3. (Optional) add `FORMSPREE_ENDPOINT` or `RESEND_API_KEY` in Project → Settings → Environment Variables
4. Deploy. That's it.

No other config needed — `next.config.mjs`, Tailwind, and TypeScript are all wired up.
