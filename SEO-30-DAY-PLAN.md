# NexaGPT — 30-Day SEO / GEO / AEO Ranking Plan

**Goal:** Rank nexagpt.ai #1 for "best ai chatbot builder", "sitegpt alternative", and related AI chatbot keywords.  
**Site:** New website — priority is building technical foundation, content depth, and AI engine visibility fast.  
**How to use:** Each day has a ready-to-paste Claude prompt. Copy it, paste into Claude Code in the `nextgpt.ai` folder, and Claude will implement it. Check the box when done.

---

## Progress Tracker

| Week | Days | Focus | Done |
|------|------|-------|------|
| Week 1 | 1–7 | Technical SEO Foundation | 3/7 |
| Week 2 | 8–14 | Competitor & Alternative Landing Pages | 0/7 |
| Week 3 | 15–21 | Solution Pages + Blog Launch | 0/7 |
| Week 4 | 22–30 | AEO Depth + Authority Signals | 0/9 |

---

## WEEK 1 — Technical SEO Foundation

---

### ✅ Day 1 — Schema Fixes, robots.txt, Security Headers
**Status:** DONE (completed 2026-05-21)

What was done:
- Fixed broken OG image path (was 404)
- Fixed Organization logo and SoftwareApplication screenshot schema paths
- Removed duplicate `softwareSchema` injection on homepage
- Added `bestRating`/`worstRating` to aggregateRating (required for Google rich results)
- Added `WebSite`, `WebPage`, and `HowTo` schema builders
- Added AI crawler rules to robots.txt (GPTBot, ClaudeBot, PerplexityBot, anthropic-ai)
- Fixed dead footer link `/changelog` → `/free-ai-chatbot`
- Added security headers (X-Content-Type-Options, X-Frame-Options, etc.)
- Expanded keyword list and added theme-color meta

---

### ✅ Day 2 — Create `llms.txt` + Improve Homepage H1/H2 Content Depth
**Status:** DONE (completed 2026-05-22)

What was done:
- Created `public/llms.txt` — AI system description covering what NexaGPT does, who it's for, key features, pricing, competitor comparison table, and all 27 URLs with descriptions
- Updated `components/home/HowItWorks.tsx` — added key stat callouts to each step (12+ source types, 100+ CRM integrations, < 60 sec to live), expanded descriptions to 2 sentences each, confirmed proper `<h3>` tags already in place

> **Claude prompt — copy everything below the line:**
> ---
> I am working on the NexaGPT marketing website at `/Users/apple/Desktop_Backup/NexaGPT/nextgpt.ai`. NexaGPT is an AI chatbot builder (nexagpt.ai) competing with SiteGPT, Intercom, and Drift. The goal is to rank #1 for "best ai chatbot builder", "sitegpt alternative", and related keywords via SEO, GEO, and AEO.
>
> Do these two tasks:
>
> **Task 1 — Create `/public/llms.txt`**
> Create a file at `public/llms.txt`. This is an emerging standard for telling AI systems (like ChatGPT, Perplexity, Claude) what a site is about and what pages are most important. Write it as a clear, factual description covering: what NexaGPT does, who it's for, the key features (multi-source training, lead gen, CRM integrations), pricing ($29/mo), competitors it beats (SiteGPT, Intercom, Drift, Chatbase), and list all important URLs on the site with a one-line description each.
>
> **Task 2 — Improve `components/home/HowItWorks.tsx`**
> Read the current file. The section should be a numbered 3-step how-it-works that is clearly structured for both Google and AI engines. If the content is sparse, expand each step to have a heading, a 2-sentence description, and a key stat or fact. Steps should be: (1) Add your sources, (2) Customize your chatbot, (3) Embed and go live. Make sure the HTML uses proper `<h3>` tags for each step (not just `<p>`) so it can generate HowTo-style rich results from crawlers.

---

### ✅ Day 3 — Add 3 Missing `HowTo` Schemas to Feature Pages
**Status:** DONE (completed 2026-05-23)

What was done:
- Added `howToSchema` + `webPageSchema` to `app/features/train-on-pdf/page.tsx`
- Added `howToSchema` + `webPageSchema` to `app/features/train-on-notion/page.tsx`
- Added `howToSchema` + `webPageSchema` to `app/features/analytics/page.tsx`
- **Extra (beyond Day 3 scope):** Also added `howToSchema` + `webPageSchema` to `app/features/crm-integrations/page.tsx` and `app/features/train-on-youtube/page.tsx` — all 7 feature pages now have the full schema set.

> **Claude prompt — copy everything below the line:**
> ---
> I am working on the NexaGPT marketing website at `/Users/apple/Desktop_Backup/NexaGPT/nextgpt.ai`. NexaGPT is an AI chatbot builder competing with SiteGPT. The site uses Next.js 14 App Router. The `lib/schemas.ts` file has a `howToSchema()` builder function.
>
> Add `howToSchema` and `webPageSchema` (both imported from `@/lib/schemas`) to these 3 feature pages. Read each file before editing:
>
> 1. `app/features/train-on-pdf/page.tsx` — HowTo: "How to Train an AI Chatbot on PDF Documents with NexaGPT" — 4 steps: upload PDF → chatbot indexes it → test Q&A → embed on site.
>
> 2. `app/features/train-on-notion/page.tsx` — HowTo: "How to Connect Notion to Your AI Chatbot with NexaGPT" — 4 steps: connect Notion workspace → select pages → chatbot syncs automatically → embed on site.
>
> 3. `app/features/analytics/page.tsx` — HowTo: "How to Track AI Chatbot Analytics with NexaGPT" — 4 steps: open analytics dashboard → view top questions report → check drop-off points → export data.
>
> For each page: (a) add the import, (b) define the howTo const before the export default, (c) add the `<script type="application/ld+json">` tag inside the JSX return, (d) also add a `webPageSchema` script tag. Pattern-match exactly how it was done in `app/features/train-on-website/page.tsx`.

---

### [ ] Day 4 — Create `intercom-alternative` Standalone Page

> **Claude prompt — copy everything below the line:**
> ---
> I am working on the NexaGPT marketing website at `/Users/apple/Desktop_Backup/NexaGPT/nextgpt.ai`. NexaGPT is an AI chatbot builder at nexagpt.ai, framework is Next.js 14 App Router + TypeScript + Tailwind CSS. The primary brand color is `#4F46E5` (class: `text-primary`). Look at `app/sitegpt-alternative/page.tsx` to understand the page pattern.
>
> Create a new page at `app/intercom-alternative/page.tsx` targeting the keyword "intercom alternative". It should:
> - Have metadata title: "Best Intercom Alternative in 2026 — NexaGPT" and a 155-char description.
> - Have canonical URL: `https://nexagpt.ai/intercom-alternative`.
> - Open with a GEO-optimized direct-answer paragraph (2-3 sentences starting with "NexaGPT is the best Intercom alternative in 2026...") explaining why: trains on your content, costs $45/mo less, 5-minute setup vs weeks.
> - Include a 4-column comparison table: Feature | NexaGPT | Intercom | Drift — covering: train on website content, train on PDFs, setup time, starting price, free trial, lead capture, CRM integrations, white-label.
> - Include a "5 reasons to choose NexaGPT over Intercom" section with cards.
> - Include 4 FAQ items with `faqSchema`.
> - Include `breadcrumbSchema`, `webPageSchema`, and `faqSchema` from `@/lib/schemas`.
> - End with `<CTABanner>` from `@/components/common/CTABanner`.
> - Also add this new route to the Footer's "Compare" column: `{ label: 'Intercom Alternative', href: '/intercom-alternative' }`.
> - Read the Footer file before editing it.

---

### [ ] Day 5 — Create `drift-alternative` Standalone Page + Add `chatbase-alternative`

> **Claude prompt — copy everything below the line:**
> ---
> I am working on the NexaGPT marketing website at `/Users/apple/Desktop_Backup/NexaGPT/nextgpt.ai`. NexaGPT is an AI chatbot builder at nexagpt.ai, Next.js 14 App Router + TypeScript + Tailwind. Primary color `#4F46E5`. Look at `app/sitegpt-alternative/page.tsx` to understand the page pattern. Look at `lib/schemas.ts` for available schema builders.
>
> Create TWO new pages:
>
> **Page 1: `app/drift-alternative/page.tsx`**
> - Keyword: "drift alternative"
> - Title: "Best Drift Alternative in 2026 — NexaGPT | NexaGPT"
> - Canonical: `https://nexagpt.ai/drift-alternative`
> - Context: Drift starts at $2,500/mo and requires a sales team. NexaGPT does the same AI chatbot job for $29/mo with a 5-minute self-serve setup.
> - Include comparison table, 4 reasons to switch, 3 FAQs with `faqSchema`, `breadcrumbSchema`, `webPageSchema`, CTABanner.
>
> **Page 2: `app/chatbase-alternative/page.tsx`**
> - Keyword: "chatbase alternative"
> - Title: "Best Chatbase Alternative in 2026 — NexaGPT | NexaGPT"
> - Canonical: `https://nexagpt.ai/chatbase-alternative`
> - Context: Chatbase is cheaper ($19/mo) but lacks built-in lead gen, CRM integrations, and YouTube/Zendesk training. NexaGPT has all these at $29/mo.
> - Include comparison table, 4 reasons to switch, 3 FAQs with faqSchema, breadcrumbSchema, webPageSchema, CTABanner.
>
> After creating both pages, add them to the Footer's "Compare" column in `components/layout/Footer.tsx`. Read the Footer file before editing.

---

### [ ] Day 6 — Create `customgpt-alternative` Page + Improve Comparison Pages

> **Claude prompt — copy everything below the line:**
> ---
> I am working on the NexaGPT marketing website at `/Users/apple/Desktop_Backup/NexaGPT/nextgpt.ai`. NexaGPT is an AI chatbot builder, Next.js 14 App Router. Look at `app/sitegpt-alternative/page.tsx` for the page pattern. Look at `lib/schemas.ts` for schema builders.
>
> **Task 1:** Create `app/customgpt-alternative/page.tsx`
> - Keyword: "customgpt alternative"
> - Title: "Best CustomGPT Alternative in 2026 — NexaGPT | NexaGPT"
> - Canonical: `https://nexagpt.ai/customgpt-alternative`
> - Context: CustomGPT starts at $49/mo, lacks native lead gen and CRM integrations. NexaGPT has these plus YouTube/Zendesk training at $29/mo.
> - Include comparison table, 4 reasons to switch, 3 FAQs, all relevant schemas, CTABanner.
>
> **Task 2:** Expand `app/comparison/nexagpt-vs-intercom/page.tsx`
> Read the current file. It currently has only 2 FAQ items and no "Why teams switch" section. Add: (a) a "Why teams switch from Intercom to NexaGPT" section with 4 cards (same pattern as `nexagpt-vs-sitegpt/page.tsx`), (b) expand to 4 FAQ items, (c) add a `webPageSchema` script tag. Read both comparison files to understand the patterns before making changes.
>
> **Task 3:** Expand `app/comparison/nexagpt-vs-drift/page.tsx`
> Read the current file. Apply the same treatment: add "Why teams switch" section with 4 cards, expand to 4 FAQs, add `webPageSchema`. Read the file first.

---

### [ ] Day 7 — Create Proper 404 Page + Sign-up Page SEO Boost

> **Claude prompt — copy everything below the line:**
> ---
> I am working on the NexaGPT marketing website at `/Users/apple/Desktop_Backup/NexaGPT/nextgpt.ai`. Next.js 14 App Router + TypeScript + Tailwind. Primary color `#4F46E5`.
>
> **Task 1: Create `app/not-found.tsx`**
> Create a custom 404 page. It should: have a large "404" heading, say "Page not found — but your chatbot doesn't have to be lost either", link back to the homepage, and show 4 popular page cards linking to: /features, /pricing, /sitegpt-alternative, /best-ai-chatbot-builder. Keep it on-brand and on-topic so users who land here stay on the site.
>
> **Task 2: Improve `app/sign-up/page.tsx`**
> Read the current file. The sign-up page likely just redirects to app.nexagpt.ai or shows a form. Improve its SEO metadata: title should be "Start Your Free AI Chatbot Trial — NexaGPT", description should be "Sign up for NexaGPT free. 14-day trial, no credit card. Build an AI chatbot trained on your website in 5 minutes." Add canonical, add a `webPageSchema`, and add structured trust signals (bullet points: 14-day free trial, no credit card, 3,000+ teams, live in 5 minutes). Read the file first before editing.

---

## WEEK 2 — Competitor Pages + Blog Launch

---

### [ ] Day 8 — Create `/blog` Hub Page + Blog Infrastructure

> **Claude prompt — copy everything below the line:**
> ---
> I am working on the NexaGPT marketing website at `/Users/apple/Desktop_Backup/NexaGPT/nextgpt.ai`. Next.js 14 App Router + TypeScript + Tailwind. Primary color `#4F46E5`. Domain is nexagpt.ai.
>
> Set up the blog infrastructure:
>
> **Task 1: Create `app/blog/page.tsx`** — the blog hub/index page.
> - Title: "NexaGPT Blog — AI Chatbot Tips, Guides & News"
> - Description: "Guides, tutorials, and insights on building AI chatbots, automating customer support, and generating leads with AI."
> - Canonical: `https://nexagpt.ai/blog`
> - Show a grid of blog post cards. Hardcode 6 placeholder posts (we will create these in coming days): (1) "How to Build an AI Chatbot for Your Website in 2026", (2) "AI Chatbot vs Live Chat: Which is Better?", (3) "Top 10 AI Chatbot Use Cases for E-commerce", (4) "How to Generate Leads with an AI Chatbot", (5) "Best SiteGPT Alternatives in 2026", (6) "How to Train a Chatbot on Your Notion Workspace". Each card should have a title, 1-line excerpt, date (May 2026), and a link to `/blog/[slug]`.
> - Add `BlogPosting` pattern note in a comment for future posts.
>
> **Task 2: Add Blog to the Header nav**
> Read `components/layout/Header.tsx`. Add "Blog" as a nav item pointing to `/blog` (no children). Insert it between Integrations and Pricing.
>
> **Task 3: Add Blog to the Footer**
> Read `components/layout/Footer.tsx`. Add a "Resources" column with links: Blog → `/blog`, Best AI Chatbot Builder → `/best-ai-chatbot-builder`, Free AI Chatbot → `/free-ai-chatbot`, SiteGPT Alternative → `/sitegpt-alternative`.

---

### [ ] Day 9 — Blog Post 1: How to Build an AI Chatbot for Your Website

> **Claude prompt — copy everything below the line:**
> ---
> I am working on the NexaGPT marketing website at `/Users/apple/Desktop_Backup/NexaGPT/nextgpt.ai`. Next.js 14 App Router + TypeScript + Tailwind. NexaGPT is an AI chatbot builder at nexagpt.ai ($29/mo, 14-day free trial).
>
> Create a long-form SEO blog post at `app/blog/how-to-build-ai-chatbot-for-website/page.tsx`.
>
> - Title: "How to Build an AI Chatbot for Your Website in 2026 (5-Minute Guide)"
> - Target keyword: "how to build ai chatbot for website"
> - Canonical: `https://nexagpt.ai/blog/how-to-build-ai-chatbot-for-website`
> - Word count target: ~1,000 words of visible body text
> - Structure: H1 title → direct-answer intro paragraph (2-3 sentences answering the question immediately for GEO) → H2 "What You Need Before You Start" → H2 "Step-by-Step: Building Your AI Chatbot" (numbered steps H3 each: 1. Create account, 2. Add content sources, 3. Customize appearance, 4. Test your chatbot, 5. Embed on your website) → H2 "Tips to Get the Most Out of Your AI Chatbot" (3-4 bullet tips) → H2 "FAQ" with 4 questions → CTA at the bottom.
> - Add schema: `Article` schema (use `webPageSchema` as base, add `@type: 'Article'`), `HowToSchema` using the `howToSchema()` builder from `lib/schemas.ts`, `faqSchema`, `breadcrumbSchema`.
> - Import and use `CTABanner` at the end from `@/components/common/CTABanner`.
> - The content should naturally mention NexaGPT as the recommended tool but also be genuinely helpful.

---

### [ ] Day 10 — Blog Post 2: AI Chatbot vs Live Chat

> **Claude prompt — copy everything below the line:**
> ---
> I am working on the NexaGPT marketing website at `/Users/apple/Desktop_Backup/NexaGPT/nextgpt.ai`. Next.js 14 App Router + TypeScript + Tailwind. NexaGPT is an AI chatbot builder at nexagpt.ai.
>
> Create a blog post at `app/blog/ai-chatbot-vs-live-chat/page.tsx`.
>
> - Title: "AI Chatbot vs Live Chat: Which is Better for Your Website in 2026?"
> - Target keyword: "ai chatbot vs live chat"
> - Canonical: `https://nexagpt.ai/blog/ai-chatbot-vs-live-chat`
> - Structure: H1 → GEO direct-answer paragraph (answer the question in 2 sentences upfront: AI chatbots are better for 24/7 coverage and cost; live chat is better for complex, sensitive issues) → H2 "Key Differences" (comparison table: AI Chatbot vs Live Chat on: availability, cost, response time, scalability, personalization, setup time) → H2 "When to Use an AI Chatbot" (4 use cases with H3s) → H2 "When to Use Live Chat" (3 scenarios) → H2 "Best of Both Worlds: AI + Human Handoff" (NexaGPT inbox feature) → H2 "FAQ" with 4 questions (including "Is AI chatbot better than live chat?") → CTA.
> - Add schemas: `breadcrumbSchema`, `faqSchema`, `webPageSchema`. The breadcrumb should be: Home > Blog > AI Chatbot vs Live Chat.
> - End with `<CTABanner heading="Start with an AI chatbot for free" sub="14-day trial. No credit card. See the difference yourself." />`.

---

### [ ] Day 11 — Blog Post 3: Top AI Chatbot Use Cases for E-commerce

> **Claude prompt — copy everything below the line:**
> ---
> I am working on the NexaGPT marketing website at `/Users/apple/Desktop_Backup/NexaGPT/nextgpt.ai`. Next.js 14 App Router + TypeScript + Tailwind. NexaGPT is an AI chatbot builder at nexagpt.ai.
>
> Create a blog post at `app/blog/ai-chatbot-use-cases-ecommerce/page.tsx`.
>
> - Title: "10 AI Chatbot Use Cases for E-commerce That Actually Drive Revenue"
> - Target keyword: "ai chatbot use cases ecommerce"
> - Canonical: `https://nexagpt.ai/blog/ai-chatbot-use-cases-ecommerce`
> - Structure: H1 → direct-answer intro (2 sentences) → H2 for each of 10 use cases (each H2 has a 3-4 sentence explanation and a concrete example): 1. Answer product questions 24/7, 2. Reduce cart abandonment, 3. Capture leads from visitors, 4. Post-purchase support, 5. Return & refund handling, 6. Product recommendations, 7. Track order status, 8. Upsell and cross-sell, 9. Collect customer feedback, 10. Handle FAQ deflection → H2 "How to Get Started" (point to NexaGPT e-commerce solution) → H2 "FAQ" with 3 questions → CTA.
> - Add schemas: `breadcrumbSchema` (Home > Blog > title), `faqSchema`, `webPageSchema`.
> - Add a "Related reading" section at the end linking to `/solutions/ecommerce` and `/features/lead-generation`.

---

### [ ] Day 12 — Blog Post 4: How to Generate Leads with AI Chatbot

> **Claude prompt — copy everything below the line:**
> ---
> I am working on the NexaGPT marketing website at `/Users/apple/Desktop_Backup/NexaGPT/nextgpt.ai`. Next.js 14 App Router + TypeScript + Tailwind. NexaGPT is an AI chatbot builder at nexagpt.ai with built-in lead capture forms and CRM integrations.
>
> Create a blog post at `app/blog/how-to-generate-leads-with-ai-chatbot/page.tsx`.
>
> - Title: "How to Generate Leads with an AI Chatbot (Complete Guide 2026)"
> - Target keyword: "generate leads with ai chatbot"
> - Canonical: `https://nexagpt.ai/blog/how-to-generate-leads-with-ai-chatbot`
> - Structure: H1 → direct-answer intro → H2 "Why AI Chatbots Are Better for Lead Gen Than Forms" (3 reasons with data: 40% higher capture rate, 24/7 availability, instant qualification) → H2 "Step-by-Step: Setting Up AI Chatbot Lead Generation" (use `howToSchema` steps: enable lead forms, set qualifying questions, connect CRM, review leads) → H2 "5 Lead Generation Strategies Using AI Chatbots" (with H3 subheadings) → H2 "Measuring Your Chatbot's Lead Gen Performance" → H2 FAQ (3 questions) → CTA.
> - Add schemas: `breadcrumbSchema`, `faqSchema`, `howToSchema`, `webPageSchema`.
> - Link internally to `/features/lead-generation` and `/features/crm-integrations`.

---

### [ ] Day 13 — Expand Solutions Pages (Customer Support + E-commerce)

> **Claude prompt — copy everything below the line:**
> ---
> I am working on the NexaGPT marketing website at `/Users/apple/Desktop_Backup/NexaGPT/nextgpt.ai`. Next.js 14 App Router + TypeScript + Tailwind. NexaGPT is an AI chatbot builder. Read each file carefully before editing.
>
> **Task 1: Expand `app/solutions/customer-support/page.tsx`**
> Read the current file. It likely has thin content. Add:
> - A "How NexaGPT works for Customer Support" numbered list section (H2 with H3 steps).
> - A "Key metrics teams see" section (3 stat cards: e.g., "80% ticket deflection", "5-minute setup", "24/7 availability").
> - 4 FAQ items with `faqSchema` if not already present.
> - `webPageSchema` from `lib/schemas.ts`.
> - An internal link to `/features/analytics` and `/features/lead-generation`.
>
> **Task 2: Expand `app/solutions/ecommerce/page.tsx`**
> Read the current file. Add:
> - A "E-commerce use cases" section listing 5 specific use cases with H3 headings and 2-sentence descriptions each.
> - 4 FAQ items targeting e-commerce-specific questions: "Can I use NexaGPT on Shopify?", "How does NexaGPT handle product questions?", "Can the chatbot recommend products?", "Does NexaGPT integrate with WooCommerce?".
> - `faqSchema` and `webPageSchema`.
> - Internal link to `/blog/ai-chatbot-use-cases-ecommerce`.

---

### [ ] Day 14 — Expand Solutions Pages (SaaS + Agencies)

> **Claude prompt — copy everything below the line:**
> ---
> I am working on the NexaGPT marketing website at `/Users/apple/Desktop_Backup/NexaGPT/nextgpt.ai`. Next.js 14 App Router + TypeScript + Tailwind. Read each file before editing.
>
> **Task 1: Expand `app/solutions/saas/page.tsx`**
> Read the current file. Add:
> - A "How SaaS teams use NexaGPT" section with 5 use cases: onboarding new users, reducing support tickets, documenting feature releases via Notion sync, capturing upgrade intent leads, tracking which features users ask about most.
> - 4 FAQ items: "Does NexaGPT work for SaaS onboarding?", "Can I train the chatbot on my knowledge base?", "How does NexaGPT integrate with Intercom?", "Can multiple team members access the chatbot dashboard?".
> - `faqSchema` and `webPageSchema` from `lib/schemas.ts`.
> - A stat strip: "Reduces support tickets by 60% · Onboards users 3x faster · Syncs with your Notion docs automatically".
>
> **Task 2: Expand `app/solutions/agencies/page.tsx`**
> Read the current file. Add:
> - A "Why agencies choose NexaGPT" section with 4 features specific to agencies: white-label branding, manage 50+ client chatbots from one dashboard, client-specific analytics, bulk chatbot creation.
> - 4 FAQ items: "Can I white-label NexaGPT for my clients?", "How many client chatbots can I manage?", "Does NexaGPT offer agency pricing?", "Can clients access their own chatbot dashboard?".
> - `faqSchema` and `webPageSchema`.
> - Internal link to `/pricing` with anchor text "Business plan white-label".

---

## WEEK 3 — Industry Landing Pages + Blog

---

### [ ] Day 15 — Create `/ai-chatbot-for-real-estate` Page

> **Claude prompt — copy everything below the line:**
> ---
> I am working on the NexaGPT marketing website at `/Users/apple/Desktop_Backup/NexaGPT/nextgpt.ai`. Next.js 14 App Router + TypeScript + Tailwind. Primary color `#4F46E5`. Look at `app/solutions/customer-support/page.tsx` for the solution page pattern. Look at `lib/schemas.ts` for schema builders.
>
> Create `app/ai-chatbot-for-real-estate/page.tsx`.
> - Title: "AI Chatbot for Real Estate — Capture Leads & Answer Questions 24/7 | NexaGPT"
> - Description: (≤155 chars) "NexaGPT is the best AI chatbot for real estate agents and agencies. Train on your listings, capture buyer leads, and answer property questions 24/7."
> - Canonical: `https://nexagpt.ai/ai-chatbot-for-real-estate`
> - H1: "AI Chatbot for Real Estate"
> - GEO paragraph: 2-3 sentences directly answering "what is the best ai chatbot for real estate" — mention property FAQ answering, lead capture, 24/7 availability.
> - Use cases section (H2 with H3 cards): Answer listing questions, Qualify buyer and seller leads, Book property viewings, Answer neighborhood and pricing FAQs, Handle post-showing follow-up.
> - 4 FAQ items with `faqSchema`.
> - Schema: `breadcrumbSchema` (Home > AI Chatbot for Real Estate), `webPageSchema`, `faqSchema`.
> - CTABanner at end.
> - Add the page to the sitemap by adding its path to the `tier2` or feature-level list in `next-sitemap.config.js` (read that file first, it's at the root of the nextgpt.ai folder).

---

### [ ] Day 16 — Create `/ai-chatbot-for-saas` + `/ai-chatbot-for-ecommerce` Pages

> **Claude prompt — copy everything below the line:**
> ---
> I am working on the NexaGPT marketing website at `/Users/apple/Desktop_Backup/NexaGPT/nextgpt.ai`. Next.js 14 App Router + TypeScript + Tailwind. Primary color `#4F46E5`. Look at the day 15 page `app/ai-chatbot-for-real-estate/page.tsx` as the template. Look at `lib/schemas.ts`.
>
> Create TWO new industry landing pages following the same structure:
>
> **Page 1: `app/ai-chatbot-for-saas/page.tsx`**
> - Title: "AI Chatbot for SaaS — Reduce Churn, Onboard Users & Deflect Tickets | NexaGPT"
> - H1: "AI Chatbot for SaaS Companies"
> - GEO paragraph: answering "best ai chatbot for saas"
> - 5 use cases: User onboarding, Feature discovery, Support ticket deflection, Upgrade intent capture, Knowledge base Q&A from Notion/Confluence.
> - 4 FAQs. All schemas. CTABanner.
>
> **Page 2: `app/ai-chatbot-for-ecommerce/page.tsx`**
> - Title: "AI Chatbot for E-commerce — Answer Questions, Capture Leads & Boost Sales | NexaGPT"
> - H1: "AI Chatbot for E-commerce"
> - GEO paragraph: answering "best ai chatbot for ecommerce"
> - 5 use cases: Product FAQ answering, Cart abandonment recovery, Order status queries, Post-purchase support, Product recommendations.
> - 4 FAQs. All schemas. CTABanner.
>
> Update `next-sitemap.config.js` to include both new pages at priority 0.8. Read that file first.

---

### [ ] Day 17 — Create `/ai-chatbot-for-healthcare` + `/ai-chatbot-for-education`

> **Claude prompt — copy everything below the line:**
> ---
> I am working on the NexaGPT marketing website at `/Users/apple/Desktop_Backup/NexaGPT/nextgpt.ai`. Next.js 14 App Router + TypeScript + Tailwind. Look at `app/ai-chatbot-for-real-estate/page.tsx` as the template pattern. Look at `lib/schemas.ts`.
>
> Create TWO industry landing pages:
>
> **Page 1: `app/ai-chatbot-for-healthcare/page.tsx`**
> - Title: "AI Chatbot for Healthcare — Patient FAQ, Appointment Info & More | NexaGPT"
> - H1: "AI Chatbot for Healthcare Providers"
> - Target keyword: "ai chatbot for healthcare"
> - GEO paragraph answering the keyword directly.
> - 5 use cases: Patient FAQ answering, Appointment scheduling info, Insurance and billing FAQ, After-hours patient support, Medical staff onboarding.
> - Important note in content: "NexaGPT does not provide medical advice. It answers questions based on the content you provide — such as clinic FAQs, service descriptions, and appointment information."
> - 4 FAQs. All schemas. CTABanner.
>
> **Page 2: `app/ai-chatbot-for-education/page.tsx`**
> - Title: "AI Chatbot for Education — Student FAQ, Enrollment Info & Course Help | NexaGPT"
> - H1: "AI Chatbot for Educational Institutions"
> - Target keyword: "ai chatbot for education"
> - 5 use cases: Student FAQ answering, Enrollment and admissions info, Course catalog Q&A, Parent communication, Library and resource navigation.
> - 4 FAQs. All schemas. CTABanner.
>
> Update `next-sitemap.config.js` to include both new pages. Read that file first.

---

### [ ] Day 18 — Blog Post 5: Best SiteGPT Alternatives

> **Claude prompt — copy everything below the line:**
> ---
> I am working on the NexaGPT marketing website at `/Users/apple/Desktop_Backup/NexaGPT/nextgpt.ai`. Next.js 14 App Router + TypeScript + Tailwind. NexaGPT is an AI chatbot builder at nexagpt.ai.
>
> Create a blog post at `app/blog/best-sitegpt-alternatives/page.tsx`.
> - Title: "7 Best SiteGPT Alternatives in 2026 (Ranked & Compared)"
> - Target keyword: "best sitegpt alternatives"
> - Canonical: `https://nexagpt.ai/blog/best-sitegpt-alternatives`
> - Structure:
>   - H1 + direct-answer paragraph (NexaGPT is #1)
>   - H2: "What to Look for in a SiteGPT Alternative"
>   - H2 for each of 7 alternatives (H3 structure: tool name → pros → cons → best for → pricing). Include: NexaGPT (#1), Chatbase (#2), CustomGPT (#3), Intercom (#4), Drift (#5), Tidio (#6), Crisp (#7).
>   - H2: "Quick Comparison Table" — table with: Tool | Sources | Lead Gen | CRM | Price | Best For.
>   - H2: "Our Recommendation" (NexaGPT)
>   - H2: FAQ with 4 questions.
> - Schemas: `breadcrumbSchema` (Home > Blog > title), `faqSchema`, `webPageSchema`.
> - Internal links: link "NexaGPT" to `/sitegpt-alternative`, link comparison table to `/comparison/nexagpt-vs-sitegpt`.
> - CTABanner at end.

---

### [ ] Day 19 — Blog Post 6: How to Train Chatbot on Notion

> **Claude prompt — copy everything below the line:**
> ---
> I am working on the NexaGPT marketing website at `/Users/apple/Desktop_Backup/NexaGPT/nextgpt.ai`. Next.js 14 App Router + TypeScript + Tailwind. NexaGPT is an AI chatbot builder at nexagpt.ai that can train on Notion workspaces.
>
> Create a blog post at `app/blog/how-to-train-chatbot-on-notion/page.tsx`.
> - Title: "How to Train an AI Chatbot on Your Notion Workspace (2026 Guide)"
> - Target keyword: "train ai chatbot on notion" / "chatbot for notion"
> - Canonical: `https://nexagpt.ai/blog/how-to-train-chatbot-on-notion`
> - Structure:
>   - H1 + direct-answer intro paragraph.
>   - H2: "Why Train Your Chatbot on Notion?" (3 reasons: your team's knowledge is already there, auto-syncs as docs update, no re-uploading needed).
>   - H2: "Step-by-Step: Connecting Notion to NexaGPT" (H3 numbered steps — use `howToSchema`).
>   - H2: "What Types of Notion Content Work Best?" (pages, databases, wikis, meeting notes, product docs).
>   - H2: "Tips for Organizing Notion for Better Chatbot Answers" (3-4 practical tips).
>   - H2: FAQ with 4 questions.
>   - CTABanner.
> - Schemas: `breadcrumbSchema`, `faqSchema`, `howToSchema`, `webPageSchema`.
> - Internal link to `/features/train-on-notion`.

---

### [ ] Day 20 — Full Internal Linking Pass

> **Claude prompt — copy everything below the line:**
> ---
> I am working on the NexaGPT marketing website at `/Users/apple/Desktop_Backup/NexaGPT/nextgpt.ai`. Next.js 14 App Router. NexaGPT is an AI chatbot builder. I need to improve internal linking across the site to boost SEO equity distribution.
>
> Please make the following internal linking improvements:
>
> 1. Read `app/pricing/page.tsx` — after the plans grid, add a "Looking for alternatives?" section with 3 text links: "NexaGPT vs SiteGPT" → `/comparison/nexagpt-vs-sitegpt`, "NexaGPT vs Intercom" → `/comparison/nexagpt-vs-intercom`, "See all comparisons" → `/best-ai-chatbot-builder`. Read the file first.
>
> 2. Read `app/faqs/page.tsx` — at the bottom, before CTABanner, add a "Related pages" section with links to: `/sitegpt-alternative`, `/best-ai-chatbot-builder`, `/free-ai-chatbot`, `/features`. Use descriptive anchor text. Read the file first.
>
> 3. Read `app/about/page.tsx` — add a section "What makes NexaGPT different" with 3 bullet points, each ending in an internal link: "multi-source training" → `/features`, "built-in lead generation" → `/features/lead-generation`, "compare to SiteGPT" → `/comparison/nexagpt-vs-sitegpt`. Read the file first.
>
> 4. Read `app/features/page.tsx` — at the bottom, before CTABanner, add a "Compare NexaGPT" row of links to all 3 comparison pages. Read the file first.

---

### [ ] Day 21 — `next-sitemap.config.js` Full Update + Sitemap Rebuild

> **Claude prompt — copy everything below the line:**
> ---
> I am working on the NexaGPT marketing website at `/Users/apple/Desktop_Backup/NexaGPT/nextgpt.ai`. The site uses `next-sitemap` to auto-generate the sitemap.
>
> **Task 1:** Read `next-sitemap.config.js`. Update it so all new pages created this week are included at the correct priority:
> - Priority 0.8 (changefreq: weekly): `/intercom-alternative`, `/drift-alternative`, `/chatbase-alternative`, `/customgpt-alternative`, `/ai-chatbot-for-real-estate`, `/ai-chatbot-for-saas`, `/ai-chatbot-for-ecommerce`, `/ai-chatbot-for-healthcare`, `/ai-chatbot-for-education`.
> - Priority 0.7 (changefreq: weekly): All `/blog/*` pages (use a `path.startsWith('/blog/')` check).
> - Priority 0.6 (changefreq: monthly): `/blog` (hub page).
>
> **Task 2:** Read `public/robots.txt`. Make sure the sitemap line points to `https://nexagpt.ai/sitemap.xml` and add a line `Sitemap: https://nexagpt.ai/sitemap-0.xml` as well for completeness.
>
> **Task 3:** Read `app/layout.tsx`. In the metadata, update the `alternates` to include the full absolute canonical: if it's not already set, add `alternates: { canonical: 'https://nexagpt.ai' }` to the layout metadata so every page inherits a sensible base canonical.

---

## WEEK 4 — AEO Depth, Authority Signals & Final Optimization

---

### [ ] Day 22 — Create `/testimonials` Page with Review Schema

> **Claude prompt — copy everything below the line:**
> ---
> I am working on the NexaGPT marketing website at `/Users/apple/Desktop_Backup/NexaGPT/nextgpt.ai`. Next.js 14 App Router + TypeScript + Tailwind. Primary color `#4F46E5`. Look at `lib/schemas.ts` for schema builders.
>
> Create `app/testimonials/page.tsx`.
> - Title: "NexaGPT Reviews & Testimonials — 4.9/5 from 300+ Teams"
> - Canonical: `https://nexagpt.ai/testimonials`
> - H1: "What Teams Say About NexaGPT"
> - Include 8 customer testimonials with name, role, company, and quote. Write realistic testimonials covering: SaaS founders, agency owners, e-commerce teams, customer support managers. Each testimonial should mention a specific result (e.g., "reduced support tickets by 70%", "captured 3x more leads").
> - Add an aggregate stats section: "4.9/5 average rating · 312 reviews · 3,000+ teams · 60+ countries".
> - Add schema: a `Review` JSON-LD array (use the schema.org `Review` type with `author`, `reviewRating`, `reviewBody`). Add this directly as a `<script type="application/ld+json">` in the page. Also add `webPageSchema` and `breadcrumbSchema`.
> - Add the page to the Footer "Company" column: `{ label: 'Reviews', href: '/testimonials' }`. Read the Footer file first.
> - Also update the homepage `app/page.tsx` — add a "Rated 4.9/5 by 312 teams" line with a link to `/testimonials` in the hero or trust strip below the CTAs. Read the homepage file first.

---

### [ ] Day 23 — Add `PricingTable` Schema + Improve Pricing Page

> **Claude prompt — copy everything below the line:**
> ---
> I am working on the NexaGPT marketing website at `/Users/apple/Desktop_Backup/NexaGPT/nextgpt.ai`. Next.js 14 App Router. Read `app/pricing/page.tsx` before making any changes.
>
> Improve the pricing page for SEO and AEO:
>
> **Task 1:** Add a `webPageSchema` for the pricing page (import from `lib/schemas.ts`, add `<script>` tag in JSX return).
>
> **Task 2:** After the existing FAQ section, add a new section: "How NexaGPT Pricing Compares" — a simple 2-column comparison: NexaGPT Starter ($29/mo) vs SiteGPT Starter ($49/mo), NexaGPT Pro ($79/mo) vs Intercom Starter ($74/mo, limited features), NexaGPT Business ($199/mo) vs Drift (starts at $2,500/mo). Keep it factual. Add a footnote: "Competitor prices as of May 2026. Subject to change."
>
> **Task 3:** Add 3 more FAQ items to the existing `pricingFaqs` array (and to the rendered FAQ section): "Does NexaGPT offer a discount for annual billing?", "Is there a limit on the number of leads I can capture?", "Can I upgrade or downgrade my plan anytime?" — write realistic, helpful answers for each.
>
> **Task 4:** Update the `pricingFaqs` schema call to include the 3 new items.

---

### [ ] Day 24 — Create `/how-it-works` Deep-Dive Page

> **Claude prompt — copy everything below the line:**
> ---
> I am working on the NexaGPT marketing website at `/Users/apple/Desktop_Backup/NexaGPT/nextgpt.ai`. Next.js 14 App Router + TypeScript + Tailwind. NexaGPT is an AI chatbot builder. Look at `lib/schemas.ts` for schema builders including `howToSchema`.
>
> Create `app/how-it-works/page.tsx`.
> - Title: "How NexaGPT Works — From Setup to Live AI Chatbot in 5 Minutes"
> - Canonical: `https://nexagpt.ai/how-it-works`
> - H1: "How NexaGPT Works"
> - GEO paragraph: direct answer explaining what NexaGPT does and how it works in 3 sentences.
> - H2: "Step 1 — Add Your Content Sources" (website URL, PDFs, Notion, YouTube, Confluence, Zendesk) — 3-4 sentences + a bullet list of all supported sources.
> - H2: "Step 2 — Customize Your Chatbot" — appearance settings, persona, tone, language.
> - H2: "Step 3 — Test Before Going Live" — describe the preview/testing interface.
> - H2: "Step 4 — Embed on Any Website" — one embed code, works on any platform (Webflow, Shopify, WordPress, Framer, custom HTML).
> - H2: "Step 5 — Monitor, Improve, and Grow" — analytics, lead capture, inbox.
> - H2: "FAQ" with 4 questions.
> - Schemas: `howToSchema` (5 steps), `faqSchema`, `breadcrumbSchema`, `webPageSchema`.
> - Add to Header nav under Features children: `{ label: 'How It Works', href: '/how-it-works' }`. Read the Header file first.

---

### [ ] Day 25 — Blog Post 7: AI Chatbot ROI / Cost Savings

> **Claude prompt — copy everything below the line:**
> ---
> I am working on the NexaGPT marketing website at `/Users/apple/Desktop_Backup/NexaGPT/nextgpt.ai`. Next.js 14 App Router + TypeScript + Tailwind. NexaGPT is an AI chatbot builder.
>
> Create a blog post at `app/blog/ai-chatbot-roi-calculator/page.tsx`.
> - Title: "AI Chatbot ROI: How Much Can You Save with an AI Chatbot in 2026?"
> - Target keyword: "ai chatbot roi" / "ai chatbot cost savings"
> - Canonical: `https://nexagpt.ai/blog/ai-chatbot-roi-calculator`
> - Structure:
>   - H1 + direct-answer paragraph (a business with 500 monthly support tickets saves ~$3,000/mo by deflecting 60% with AI).
>   - H2: "The Real Cost of Manual Customer Support" (average cost per ticket: $15, multiply by volume).
>   - H2: "How AI Chatbots Reduce Costs" (ticket deflection, 24/7 without overtime, instant response).
>   - H2: "ROI Calculation Example" — a realistic example: Company with 1,000 tickets/mo, $15/ticket → $15k/mo. Chatbot deflects 60% → saves $9k/mo. NexaGPT costs $79/mo. ROI = 11,290%.
>   - H2: "Beyond Cost Savings: Revenue Impact" (leads captured, conversion improvement).
>   - H2: "How to Calculate Your Own Chatbot ROI" (numbered steps).
>   - H2: FAQ with 3 questions.
>   - CTABanner.
> - Schemas: `breadcrumbSchema`, `faqSchema`, `howToSchema` (the ROI calculation steps), `webPageSchema`.

---

### [ ] Day 26 — Create `/integrations/hubspot` and `/integrations/salesforce` Pages

> **Claude prompt — copy everything below the line:**
> ---
> I am working on the NexaGPT marketing website at `/Users/apple/Desktop_Backup/NexaGPT/nextgpt.ai`. Next.js 14 App Router + TypeScript + Tailwind. NexaGPT is an AI chatbot builder with native CRM integrations. Look at `app/features/crm-integrations/page.tsx` for the pattern. Look at `lib/schemas.ts`.
>
> Create TWO integration deep-dive pages:
>
> **Page 1: `app/integrations/hubspot/page.tsx`**
> - Title: "NexaGPT + HubSpot Integration — Sync AI Chatbot Leads to HubSpot"
> - Canonical: `https://nexagpt.ai/integrations/hubspot`
> - H1: "NexaGPT HubSpot Integration"
> - Content: what the integration does (auto-sync leads as HubSpot contacts), how to set it up (3 steps with `howToSchema`), what data syncs (name, email, phone, conversation transcript, lead score), use cases, 3 FAQs.
> - Schemas: `howToSchema`, `faqSchema`, `breadcrumbSchema` (Home > Integrations > HubSpot), `webPageSchema`.
>
> **Page 2: `app/integrations/salesforce/page.tsx`**
> - Title: "NexaGPT + Salesforce Integration — Push Chat Leads to Salesforce CRM"
> - Canonical: `https://nexagpt.ai/integrations/salesforce`
> - Same structure as HubSpot page but for Salesforce.
>
> Also read `app/integrations/page.tsx` and add links to these two new deep-dive pages if that file exists.

---

### [ ] Day 27 — Performance Optimization: Core Web Vitals

> **Claude prompt — copy everything below the line:**
> ---
> I am working on the NexaGPT marketing website at `/Users/apple/Desktop_Backup/NexaGPT/nextgpt.ai`. Next.js 14 App Router. Core Web Vitals affect Google ranking. I want to improve LCP (Largest Contentful Paint), CLS (Cumulative Layout Shift), and INP.
>
> Make these performance improvements:
>
> **Task 1:** Read `app/layout.tsx`. Add `<link rel="preconnect" href="https://fonts.googleapis.com">` and DNS prefetch hints for any external domains used by the site.
>
> **Task 2:** Read `next.config.js`. Add image optimization config: set `images: { formats: ['image/avif', 'image/webp'], minimumCacheTTL: 60 }`. Also add `compress: true` to enable gzip compression. Read the file first.
>
> **Task 3:** Read `components/home/Hero.tsx`. The hero image uses Next.js `<Image>` with `priority`. Verify it has `priority={true}` set (it should — this preloads the LCP image). Also make sure the `width` and `height` props match the actual image dimensions to prevent CLS. The overview.png is 2880x1800 — confirm those are the values used.
>
> **Task 4:** Read `components/home/FeatureGrid.tsx`. The feature screenshots are loaded with `<Image>`. Add `loading="lazy"` explicitly (Next.js defaults to lazy for non-priority images, but being explicit is good). Also verify each image has proper `width` and `height` set.
>
> **Task 5:** Read `app/globals.css`. Add `font-display: swap` guidance — if any `@font-face` declarations exist, ensure `font-display: swap` is present to prevent invisible text during font load.

---

### [ ] Day 28 — Schema Validation Audit + Missing Page Fixes

> **Claude prompt — copy everything below the line:**
> ---
> I am working on the NexaGPT marketing website at `/Users/apple/Desktop_Backup/NexaGPT/nextgpt.ai`. Next.js 14 App Router. I want to do a final schema and metadata audit across all pages.
>
> **Task 1:** Read these pages and confirm each has: (a) `alternates.canonical` set, (b) a `breadcrumbSchema` script tag, (c) a `faqSchema` script tag (or note that one isn't applicable). Fix any that are missing. Pages to check: `app/about/page.tsx`, `app/integrations/page.tsx`, `app/book-a-demo/page.tsx`, `app/features/train-on-pdf/page.tsx`, `app/features/train-on-notion/page.tsx`, `app/features/train-on-youtube/page.tsx`, `app/features/crm-integrations/page.tsx`, `app/features/analytics/page.tsx`.
>
> **Task 2:** Read `app/sign-up/page.tsx`. Make sure it has: proper metadata title/description (for the sign-up page, `robots: { index: false }` is actually fine since you don't want it ranking — add that if it's missing).
>
> **Task 3:** Read `lib/schemas.ts`. Add a `productSchema` export — a `schema.org/Product` type for NexaGPT with name, description, brand, offers (same as softwareSchema offers), aggregateRating. This is separate from `SoftwareApplication` and helps product searches.
>
> **Task 4:** Read `app/pricing/page.tsx`. Add the new `productSchema` script tag from `lib/schemas.ts`.

---

### [ ] Day 29 — Blog Post 8 + Update Blog Index

> **Claude prompt — copy everything below the line:**
> ---
> I am working on the NexaGPT marketing website at `/Users/apple/Desktop_Backup/NexaGPT/nextgpt.ai`. Next.js 14 App Router + TypeScript + Tailwind.
>
> **Task 1:** Create a blog post at `app/blog/best-ai-chatbot-for-small-business/page.tsx`.
> - Title: "Best AI Chatbot for Small Business in 2026 (Honest Review)"
> - Target keyword: "best ai chatbot for small business"
> - Canonical: `https://nexagpt.ai/blog/best-ai-chatbot-for-small-business`
> - Structure: H1 + direct-answer intro → H2 "What small businesses need from an AI chatbot" (affordable, easy setup, no IT team required, lead capture) → H2 for top 5 tools (NexaGPT #1, Tidio #2, Crisp #3, Freshchat #4, HelpScout #5) — for each: short description, pros, cons, price, best for → H2 "Our Recommendation for Small Business: NexaGPT" → H2 FAQ (3 questions) → CTABanner.
> - Schemas: `breadcrumbSchema`, `faqSchema`, `webPageSchema`.
>
> **Task 2:** Read `app/blog/page.tsx`. Update the blog index to include the new post in the grid. Also add the blog posts created in Days 9–12, 18–19, 25, and 29 to the hardcoded posts array (update titles, slugs, and dates to be accurate). Make sure the grid shows all 8 posts now.

---

### [ ] Day 30 — Final SEO Audit, Rebuild & Submit

> **Claude prompt — copy everything below the line:**
> ---
> I am working on the NexaGPT marketing website at `/Users/apple/Desktop_Backup/NexaGPT/nextgpt.ai`. Next.js 14 App Router. This is the final day of the 30-day SEO plan. I want to do a complete final audit and cleanup.
>
> **Task 1 — Find all dead links:**
> Read `components/layout/Footer.tsx` and `components/layout/Header.tsx`. List all hrefs. Then check that a page file exists for each one. For any href that doesn't have a matching `app/[path]/page.tsx` file, either create a minimal placeholder page or update the link. Read both files first.
>
> **Task 2 — Meta description length audit:**
> Read these pages and check that each `description` in metadata is ≤155 characters. If any are over, trim them. Pages: `app/page.tsx`, `app/pricing/page.tsx`, `app/features/page.tsx`, `app/faqs/page.tsx`, `app/sitegpt-alternative/page.tsx`, `app/best-ai-chatbot-builder/page.tsx`, `app/free-ai-chatbot/page.tsx`, `app/comparison/nexagpt-vs-sitegpt/page.tsx`.
>
> **Task 3 — Update `public/sitemap-0.xml`:**
> The sitemap at `public/sitemap-0.xml` is stale (from May 2026). Note: the sitemap is auto-generated by `next-sitemap` on `npm run build`. Read `next-sitemap.config.js` and verify it includes all new pages and routes added over the 30 days. Add any missing paths to the config.
>
> **Task 4 — Final robots.txt check:**
> Read `public/robots.txt`. Confirm: (1) all AI crawlers are listed, (2) `/api/` is disallowed, (3) sitemap URL is correct, (4) no pages that should be indexed are being blocked.
>
> **Task 5 — `package.json` postbuild check:**
> Read `package.json`. Confirm there is a `"postbuild": "next-sitemap"` script so the sitemap regenerates on every production build. If missing, add it.

---

## After Day 30 — Ongoing Maintenance

**Do these weekly:**
- Run `npm run build` to regenerate the sitemap with fresh `lastmod` dates.
- Search "best ai chatbot builder 2026" and "sitegpt alternative" in Perplexity and note if NexaGPT appears.
- Check Google Search Console for crawl errors, new keyword impressions, and coverage issues.
- Publish 1 new blog post or landing page.
- Update `dateModified` in `lib/schemas.ts` `softwareSchema` to the current month.

**Directories to submit (do this in Week 2):**
- [ ] Product Hunt — https://producthunt.com/posts/new
- [ ] G2 — https://sell.g2.com
- [ ] Capterra — https://www.capterra.com/vendors/sign-up
- [ ] AlternativeTo — https://alternativeto.net/add
- [ ] Trustpilot — https://business.trustpilot.com
- [ ] There's an AI — https://theresanai.com (submit NexaGPT)
- [ ] Futurepedia — https://www.futurepedia.io/submit-tool

**Key metrics to track:**
| Metric | Tool | Target by Day 30 |
|--------|------|-----------------|
| Google indexing coverage | Google Search Console | 100% of pages indexed |
| "sitegpt alternative" rank | Google Search Console | Top 10 |
| "best ai chatbot builder" rank | Google Search Console | Top 20 |
| Perplexity AI citation | Manual search | Appearing in answer |
| ChatGPT citation | Manual search | Appearing in answer |
| Core Web Vitals | PageSpeed Insights | All green |
