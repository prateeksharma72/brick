# Brick | From Earth to Legacy

A premium Apple-style scroll storytelling website for a brick manufacturer. The hero uses a generated WebP image
sequence rendered to canvas and driven by scroll, followed by a light editorial website experience.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- GSAP ScrollTrigger
- Lenis smooth scrolling
- Framer Motion

## Commands

```bash
npm install
npm run dev
npm run build
```

The main experience lives in `app/page.tsx`. The scroll-controlled frame renderer is in
`components/FrameSequenceCanvas.tsx`, and frame extraction is handled by `scripts/extract-frames.mjs`.
