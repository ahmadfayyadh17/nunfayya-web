# Nunfayya — Atelier Website

A bespoke single-page site for **Nunfayya**, a Malaysian atelier specialising in
fashion design, wedding design and fine embroidery. Built with Vite, React,
TypeScript, Tailwind CSS and shadcn/ui, with motion-powered animations and a
soft pastel / earth / warm palette.

## Sections

- **Hero + Nav** — full-screen hero with a sticky navigation bar that turns
  frosted-cream on scroll, plus a full-screen mobile menu.
- **Atelier (About)** — studio story with a years-of-handcraft badge.
- **Craft (Services)** — the three specialisms as numbered cards.
- **Collection (Gallery)** — an auto-scrolling carousel with hover-reveal captions.
- **Brides (Testimonials)** — three vertically-scrolling testimonial columns.
- **Visit (Contact)** — studio details, appointment form and footer.

## Tech

- [Vite](https://vitejs.dev/) + React 18 + TypeScript
- [Tailwind CSS](https://tailwindcss.com/) with a custom Nunfayya theme
- [shadcn/ui](https://ui.shadcn.com/) primitives (`button`, `badge`) on Radix UI
- [motion](https://motion.dev/) for entrance and stagger animations
- [lucide-react](https://lucide.dev/) icons

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build

```bash
npm run build
npm run preview
```

## Editing content

All copy and imagery live in **`src/lib/content.ts`** — services, gallery
pieces, testimonials and contact details. Swap the Unsplash placeholders for
real photos and update the text there; no component changes needed.

Brand colours and design tokens are in `tailwind.config.js` and
`src/index.css`.

## Deployment (GitHub Pages)

A workflow at `.github/workflows/deploy.yml` builds and deploys to GitHub Pages
on every push to `main`. It sets Vite's `base` to `/<repo-name>/` automatically.
In the repo settings, set **Pages → Build and deployment → Source** to
**GitHub Actions**.

To build locally for a project site:

```bash
VITE_BASE="/<repo-name>/" npm run build
```

For a custom domain or user/organisation site served from the root, set
`VITE_BASE="/"`.
