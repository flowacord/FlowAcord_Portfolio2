# Flowacord — Marketing Site

Single-page marketing site for **Flowacord** (ALIGN. ACCELERATE. GROW.), the connected business technology platform for growing Indian enterprises. It covers FlowBiz, FlowHRMS and Tally integration.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) with React 19 and TypeScript
- [Framer Motion](https://motion.dev) and [GSAP](https://gsap.com) for animation
- [lucide-react](https://lucide.dev) for icons
- Fonts: local **Neulis Alt** (`public/font`, loaded in `globals.css`), plus Geist and Poppins via `next/font`

> This Next.js version has breaking changes from older releases. Check `node_modules/next/dist/docs/` before changing framework-level code (see `AGENTS.md`).

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script          | What it does                 |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the dev server         |
| `npm run build` | Build for production         |
| `npm run start` | Serve the production build   |

## Project layout

```
src/
  app/
    layout.tsx     Metadata, fonts, favicon
    page.tsx       The page: sections in order
    globals.css    Brand fonts, theme variables, shared styles
    sections.css   Styles of the page sections
    product.css    Styles of the app screens
  components/      One file per page section, plus shared helpers
public/            Logos, fonts, photos, hero video and image
```

## Page sections

`src/app/page.tsx` renders these components in order:

1. `Hero`: headline, both products on screen, four facts
2. `ProductsSection`: FlowBiz and FlowHRMS, with trial and Google Play links
3. `CustomSoftwareSection`: web software and apps made to order; type a business name to see it on the sample screens
4. `ProblemSection`: today and with Flowacord, side by side
5. `ArchitectureSection`: how it works with Tally, with `TallyDemo` (an entry to try; sample data, nothing is sent)
6. `FlowBizSection`: what FlowBiz does
7. `FlowHrmsSection`: what FlowHRMS does, four screens
8. `IndustriesSection`: industry solutions
9. `VisionSection`: vision and brand philosophy
10. `FaqSection`: frequently asked questions
11. `WormholeCta`: the demo form
12. `Footer`

Behind the white parts of the page, `FlowBackground` draws a slow ribbon of fine lines on one canvas with WebGL.

Shared helpers: `app/` (the phone and computer screens of both apps, built in code), `MotionWrappers` (fade and stagger animations), `ThemedSelect`, `Toast`, `GooglePlayButton` and `FlowacordLogo`.
