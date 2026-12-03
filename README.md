# Reshma CR · Quality Engineering Portfolio

A deployable, dark-theme **Next.js App Router / TypeScript** portfolio, with responsive navigation, Motion-powered reveals, animated quality-pipeline diagrams, two recruiter-friendly project case studies and a self-contained QA engineering lab.

## Setup

Requires **Node.js 20.9+** (Node 22 recommended).

```bash
npm install
cp .env.example .env.local
npm run dev
```

Then open **http://localhost:3000**. On Windows, copy `.env.example` to `.env.local` manually.

## Deploy to Vercel

1. Push this folder to a GitHub repository (omit `node_modules` and `.next`).
2. Import the repository at [vercel.com/new](https://vercel.com/new) and select the **Next.js** framework.
3. Set the environment variable `NEXT_PUBLIC_SITE_URL` to the canonical deployed URL (including `https://`, no trailing slash).
4. Deploy; Next.js generates the project detail pages, `sitemap.xml` and `robots.txt`.
5. Verify `/`, both `/projects/...` routes, `/Reshma_CR_Resume.pdf`, email and external profile links.

No backend, AI API key, or n8n deployment is required. The interactive lab is an **educational front-end simulation**, not a real test runner or a production monitor.

## Updating portfolio content

Almost all facts, dates, technology lists, links and project case-study copy live in **`data/portfolio.ts`**. Change the exported `profile`, `impact`, `projects`, `experience`, `expertise`, `qualityApproach` or `education` arrays, and rerun checks. Page appearance is in `app/globals.css`; reusable controls are under `components/`.

To replace the resume, drop a privacy-reviewed PDF into `public/Reshma_CR_Resume.pdf`. Do **not** publish contact phone numbers without explicit permission. `FACTS_TO_CONFIRM.md` documents CV discrepancies requiring review.

## Site structure

```text
app/
  layout.tsx / page.tsx / globals.css
  projects/[slug]/page.tsx
  sitemap.ts / robots.ts / not-found.tsx
components/
  navbar.tsx / hero-flow.tsx / project-diagram.tsx
  project-card.tsx / engineering-lab.tsx / count-up.tsx
  reveal.tsx / role-cycler.tsx / footer.tsx
data/portfolio.ts
public/Reshma_CR_Resume.pdf
scripts/check-links.mjs
tests/portfolio.spec.ts
FACTS_TO_CONFIRM.md
```

## Quality checks

```bash
npm run check         # strict TypeScript + source-local link/content checks
npm run build         # production build
npx playwright install chromium
npm test              # browser smoke tests at desktop + mobile widths
```

Playwright checks: recruiter-first content, anchor navigation, both project pages, resume HTTP response, accepted/rejected lab scenarios, and horizontal overflow at 360/390/768/1024/1440 px.

## Accessibility and performance

Semantic landmarks, heading hierarchy, visible focus states, keyboard-accessible navigation/demo controls, reduced-motion support, lightweight SVG/CSS visualizations, no external hero images and no runtime external API dependencies. The portfolio remains readable with animation reduced.

## Fact-checking and content boundaries

The two named GitHub repositories were checked, and all professional claims are based on the supplied CVs or public project READMEs. The **7+ years** figure is provisional pending confirmation. All simulated views use obvious labels; there are no fake clients, fake telemetry or live CI claims. See `FACTS_TO_CONFIRM.md` before publication.

**Development environment note:** This project was authored in an execution environment unable to access npm's package registry. The source-local validation script and TypeScript/JS syntax checks ran, but `npm install`, `next build`, and browser E2E execution must be performed when network access is available; do not treat them as already passed.
