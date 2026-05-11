# nextgpt.ai

Marketing website for NexaGPT — AI chatbot builder competing with SiteGPT.

**Domain:** https://nexagpt.ai  
**Framework:** Next.js 14 (App Router)  
**Dev port:** `3003` → `npm run dev`

## Tech stack
- **Next.js 14** — App Router, SSG for all marketing pages
- **TypeScript** — typed components and metadata
- **Tailwind CSS** — utility-first styling
- **next-sitemap** — auto-generates sitemap + robots.txt on `postbuild`
- **JSON-LD schemas** — inline in each page via `lib/schemas.ts`

## Dev commands
```bash
npm run dev      # start dev server on port 3003
npm run build    # production build + sitemap
npm run lint
```

## Directory layout
```
app/                    # All routes (App Router)
components/
  layout/               # Header, Footer
  home/                 # Homepage sections
  common/               # CTABanner, ComparisonTable
lib/
  schemas.ts            # Reusable JSON-LD builders
```

## SEO pattern
- Every page exports `generateMetadata` with title, description, and canonical
- Schema: import from `lib/schemas.ts` and render inline `<script type="application/ld+json">`
- Title formula: `[Primary Keyword] — [Benefit] | NexaGPT`
- Meta description: ≤155 chars, benefit-first

## Pages
| Route | Purpose | Primary keyword |
|---|---|---|
| `/` | Homepage | ai chatbot builder |
| `/features` | Features hub | nexagpt features |
| `/pricing` | Pricing | nexagpt pricing |
| `/integrations` | Integrations | ai chatbot integrations |
| `/faqs` | FAQs + FAQPage schema | nexagpt faq |
| `/comparison/nexagpt-vs-sitegpt` | Comparison | nexagpt vs sitegpt |
| `/sitegpt-alternative` | AI bait | sitegpt alternative |
| `/best-ai-chatbot-builder` | AI bait | best ai chatbot builder |
| `/free-ai-chatbot` | AI bait | free ai chatbot |
| `/solutions/*` | 4 solution pages | vertical keywords |
| `/features/*` | 7 feature deep-dives | source/feature keywords |

## Brand colors
- Primary: `#4F46E5` (indigo-600)
- Accent: `#06B6D4` (cyan-500)
- Text: `#111827` / `#6B7280`
