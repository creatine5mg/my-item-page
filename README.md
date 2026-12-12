# Malee Coco: 3D product page

A one-page product ad for Malee Coco 100% coconut water, built for the KMITL Agentic Software workshop.

> **Student project.** Not affiliated with or endorsed by Malee Group. We sell nothing; Buy links go to real stores.

- **Live:** https://creatine5mg.github.io/my-item-page/
- Sections: Product · Details · Pros · Cons · Review · Buy · Contact, with a sticky navbar that smooth-scrolls to each.
- Stack: Next.js (static export), Tailwind CSS, React Three Fiber, GSAP ScrollTrigger, Framer Motion.

## How we built it (the workshop path)
1. [Research](docs/01-research.md): label facts, sources, real retailers
2. [Design](docs/02-design.md): tokens, 3D bottle approach, motion
3. [CLAUDE.md](CLAUDE.md): rules for the coding agent
4. [Plan](docs/03-plan.md): build steps with "done when" checks
5. Build: `app/`, `components/`, `lib/data.ts`, `scripts/make-textures.py`
6. [Test](docs/04-test.md): static checks, Playwright, screenshots
7. [Publish](docs/05-publish.md): GitHub Actions to GitHub Pages

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
```
