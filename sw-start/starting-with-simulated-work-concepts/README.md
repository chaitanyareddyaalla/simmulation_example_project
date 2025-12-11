# starting-with-simulated-work-concepts

# Advanced Data Fetching — Next.js App Router (Assignment)

## Overview
This project demonstrates three rendering strategies in Next.js App Router:
- **SSG (Static)** — `/ssg` — pre-rendered at build time (`export const revalidate = false`)
- **SSR (Dynamic)** — `/ssr` — rendered on every request (`export const dynamic = 'force-dynamic'`, `fetch(..., { cache: 'no-store' })`)
- **ISR (Hybrid)** — `/isr` — statically generated and revalidated every 60 seconds (`export const revalidate = 60`)

## Which pages use which rendering strategy
- `/ssg` — Static Site Generation (SSG). Best for content that rarely changes, example: marketing pages, static blog posts.
- `/ssr` — Server-Side Rendering (SSR). Best for real-time data (dashboards, live feeds, user-specific content).
- `/isr` — Hybrid / Incremental Static Regeneration (ISR). Best for frequently updated content where eventual consistency is acceptable (news with 1-minute freshness).

## Why each approach was chosen
- **SSG**: fastest TTFB and requires no server computation per request. Use when content is stable.
- **SSR**: essential when content must be fresh every time, e.g., live prices or personalized dashboards.
- **ISR**: balances speed and freshness — pages are served statically most of the time but updated periodically.

## How caching / revalidation behavior improves performance & UX
- SSG reduces server load and provides near-instant responses (cached at CDN). Lower cost and faster perceived performance.
- SSR guarantees freshness but can increase server CPU and cost; TTFB is higher.
- ISR gives fast responses (cached) with controlled staleness; revalidation frequency lets you trade freshness for cost.

## Case Study: “The News Portal That Felt Outdated”
Problem: homepage is static and “Breaking News” stale. Switching everything to SSR solved freshness but increased cost and latency.

**Recommended balanced solution:**
- Keep homepage SSG (fast), but render the "Breaking News" widget via ISR (short revalidate interval, e.g., 30–60s) or SSR for the widget only (Edge SSR if needed).
- Use Edge caching + background revalidation where possible, and use client-side polling for ultra-fresh content (if necessary).
- This keeps most requests cheap and fast while ensuring critical parts stay fresh.

## How this app demonstrates generation modes
- `/ssg`: `export const revalidate = false` (build time)
- `/ssr`: `export const dynamic = 'force-dynamic'` and `fetch(...,{ cache: 'no-store' })`
- `/isr`: `export const revalidate = 60` and fetch with `next: { revalidate: 60 }`

## How to run locally
```bash
# Install dependencies (run in repo root)
npm install

# Development
npm run dev
# Visit in browser:
# http://localhost:3000/ssg
# http://localhost:3000/ssr
# http://localhost:3000/isr

# Build & start (production-like behavior)
npm run build
npm run start
