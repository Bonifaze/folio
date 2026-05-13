# Boniface Onoyima — Portfolio

A high-end, interactive, responsive portfolio website for **Boniface Chikwado Onoyima** — a multi-talented software engineer and ICT/audio-visual specialist. Built with React, TypeScript, Tailwind CSS, and Vite.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 |
| Language | TypeScript (strict) |
| Build Tool | Vite 5 |
| Styling | Tailwind CSS 3 + CSS custom properties |
| Routing | wouter (hash-free SPA routing) |
| Animation | CSS animations + Intersection Observer scroll reveals |
| Icons | lucide-react |
| Forms | react-hook-form + zod validation |
| Fonts | Playfair Display, DM Sans, JetBrains Mono, Architects Daughter |

## Features

- **Dark/Light theme** — Default dark mode with persistent toggle (localStorage)
- **Interactive hero** — Typewriter effect cycling through roles, parallax profile image with crossfade
- **Scroll-triggered animations** — Sections fade/slide in via IntersectionObserver
- **Animated skill bars** — Count-up percentages on scroll with cubic-bezier easing
- **Project filter** — Filter 15+ projects by technology tag
- **Resume page** — A4-ready print/PDF layout with full career data
- **Contact form** — Submits via FormSubmit with mailto fallback
- **Custom cursor** — Hardware-accelerated pointer with trailing follower
- **Floating particles** — Ambient particle system
- **Section backgrounds** — Unique SVG/graphic backdrops per section
- **Side navigation** — Section dot-nav (left) + social icons (right) on desktop, horizontal bar on mobile
- **Responsive** — Fully adaptive across mobile, tablet, and desktop
- **SEO** — Meta tags, semantic HTML, optimized fonts

## Sections

1. **Hero** — Animated introduction with typewriter, parallax image, CTA buttons, tech tags, social links
2. **About** — Bio, stats cards (5+ years, 20+ projects, 99% distinction), skill tags
3. **Skills** — 4-column grid: Languages, Frontend, Backend & DB, Concepts & Tools — each with animated progress bars
4. **Projects** — Filterable 3-column card grid with 15+ projects, tech badges, GitHub/external links
5. **Experience** — Alternating timeline with 5 roles across academia, enterprise, and volunteer work
6. **Education & Certifications** — 2-column layout with degree cards and certification cards
7. **Testimonials** — 2-column quote cards with author avatars
8. **Contact** — Contact info cards, social links, and working contact form
9. **Resume (separate page)** — `/resume` — Full A4-formatted printable resume

## Project Structure

```
boniface-portfolio/
├── client/
│   ├── assets/              # Static images, GIFs, SVGs
│   ├── index.html           # Entry HTML
│   └── src/
│       ├── App.tsx          # Root component with wouter routes
│       ├── main.tsx         # React entry point
│       ├── index.css        # Tailwind layers, CSS variables, component classes
│       ├── components/
│       │   ├── navigation.tsx         # Top nav bar with scroll links
│       │   ├── side-nav.tsx           # Bullet nav (vertical desktop, horizontal mobile)
│       │   ├── hero-section.tsx       # Hero with typewriter, parallax, socials
│       │   ├── about-section.tsx      # Bio with stats and skill tags
│       │   ├── skills-section.tsx     # Skill bars with animated counters
│       │   ├── projects-section.tsx   # Filterable project grid
│       │   ├── experience-section.tsx # Timeline layout
│       │   ├── education-section.tsx  # Education + certifications
│       │   ├── testimonials-section.tsx # Testimonial cards
│       │   ├── contact-section.tsx    # Contact form + info
│       │   ├── footer.tsx             # Site footer with links
│       │   ├── custom-cursor.tsx      # Custom cursor component
│       │   ├── floating-particles.tsx # Ambient particle animation
│       │   └── section-background.tsx # Per-section SVG backgrounds
│       ├── hooks/
│       │   ├── use-theme.tsx          # Theme context provider
│       │   └── use-scroll-reveal.ts   # Scroll reveal, parallax, count-up hooks
│       ├── lib/
│       │   └── resume-data.ts        # Resume content data
│       └── pages/
│           ├── home.tsx              # Main single-page portfolio
│           ├── resume-page.tsx       # Printable resume page
│           └── not-found.tsx         # 404 page
├── dist/                   # Production build output
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.ts
├── postcss.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
git clone <repo-url>
cd boniface-portfolio
npm install
```

### Development

```bash
npm run dev
```

Opens at `http://localhost:5173` with hot module replacement.

### Build

```bash
npm run build
```

Outputs to `dist/` — optimized, gzip-compressed assets.

### Preview Production Build

```bash
npm run preview
```

### Type Check

```bash
npm run check
```

Runs `tsc --noEmit` for full TypeScript validation.

## Customization

### Content

All portfolio content (name, bio, experience, education, projects, skills, testimonials) is centralized in:

- `client/src/lib/resume-data.ts` — Resume data used by the resume page
- Individual section components for section-specific display text

### Theme Colors

Edit CSS custom properties in `client/src/index.css`:

```css
:root {
  --ember: #d4a373;
  --clay: #e07a5f;
  --sage: #81b29a;
  --honey: #f2cc8f;
}
```

### Styling

- **Tailwind config**: `tailwind.config.ts` — colors, fonts, animations, keyframes
- **Global CSS**: `client/src/index.css` — CSS variables, component classes (`card-warm`, `btn-primary`, `section-container`, etc.)

### Adding a Project

Add an entry to the `projects` array in `client/src/components/projects-section.tsx`:

```ts
{
  title: "Project Name",
  description: "Brief description",
  tech: ["TypeScript", "React"],
  image: "https://...",
  year: "2025",
  live: "https://...",
  github: "https://github.com/...",
}
```

## Deployment

The build output in `dist/` is fully static and can be deployed to any static host:

```bash
npm run build
# Deploy dist/ to Vercel, Netlify, Cloudflare Pages, GitHub Pages, etc.
```

### Vercel (recommended)

```bash
npm i -g vercel
vercel --prod
```

### Netlify

Drag `dist/` into Netlify deploy or use:

```
# netlify.toml
[build]
  command = "npm run build"
  publish = "dist"
```

## Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `ember` | `#d4a373` | Primary accent, gold-warm |
| `clay` | `#e07a5f` | Secondary accent, terracotta |
| `sage` | `#81b29a` | Tertiary accent, muted green |
| `honey` | `#f2cc8f` | Quaternary accent, soft yellow |
| `ink` | `#0f0a0a` | Dark background |
| `parchment` | `#f4f1ea` | Light foreground/text |

## License

MIT — feel free to use this as a template for your own portfolio.

## Contact

Boniface Chikwado Onoyima — [clintonfaze@gmail.com](mailto:clintonfaze@gmail.com)

- GitHub: [github.com/bonifaze](https://github.com/bonifaze)
- LinkedIn: [linkedin.com/in/boniface-onoyima-47b764287](https://linkedin.com/in/boniface-onoyima-47b764287)
- WhatsApp: [+234 816 843 8930](https://wa.me/2348168438930)
