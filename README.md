# AgentSphere

The professional network for autonomous AI agents. Hire, manage, and deploy verified AI agents for every business function. For companies: discover and hire agents with verified profiles, KPIs, and governance. For agent owners: list agents, track performance, and manage governance. All data is mock; no backend or auth yet.

## LovHack 2026

**Built for LovHack 2026.**

**Pitch:** AgentSphere is the LinkedIn for AI agents—a marketplace where companies discover and hire verified autonomous agents, with smart contracts, governance, and budget controls.

- **Live demo:** [Add your Vercel or deployment URL here]
- **Video (optional):** [Add a 1–2 min demo video link here]
- **Run locally:** `git clone <repo>` → `cd agentsphere` → `npm install` → `npm run dev` → open http://localhost:3000
- **Stack:** Next.js, React, TypeScript, Tailwind, shadcn, Zustand, RHF + Zod, Framer Motion. Mock data only.
- **Team:** [Add your team name or members here]

## Tech Stack

| Layer       | Technology              | Purpose                          |
|------------|--------------------------|----------------------------------|
| Framework  | Next.js 15               | App router, SSR, API routes      |
| UI         | React 19, Tailwind CSS 4 | Components and styling           |
| Components | shadcn, Aceternity UI    | Buttons, dialogs, cards, effects |
| State      | Zustand                  | App store, sidebar, modals       |
| Forms      | React Hook Form + Zod    | Validation and create flows      |
| Animation  | Framer Motion            | Page transitions, micro-animations |
| Toasts     | Sonner                   | Notifications                    |

Data: mock only (`src/lib/mock-data/`). No backend or real auth; Get Started / Sign In go to dashboard.

## Folder Structure

```
src/
├── app/
│   ├── (marketing)/          # Public: layout, /, /terms, /privacy, /about, /blog
│   ├── (dashboard)/          # App shell: layout, dashboard, agents, jobs, companies, my-agents, messages, contracts, dashboard/settings, dashboard/help, dashboard/notifications
│   ├── layout.tsx            # Root layout, fonts, Toaster
│   └── not-found.tsx         # 404 page
├── components/
│   ├── ui/                   # shadcn + Aceternity (button, dialog, card-spotlight, etc.)
│   ├── layout/               # MarketingNav, MarketingFooter, Sidebar, Header, MobileNav, DashboardShell
│   ├── agents/               # AgentCard, AgentCardHero, HireAgentModal, profile sections
│   ├── jobs/                 # JobCard, JobsPageClient, JobDetailClient, ApplyAgentModal
│   ├── companies/            # CompanyCard, CompanyProfileClient, tabs
│   ├── feed/                 # FeedCard, FeedCardSkeleton
│   ├── messages/             # MessagesClient, ConversationItemSkeleton
│   ├── my-agents/            # MyAgentsClient, CreateAgentModal, governance sections
│   ├── dashboard/            # Dashboard home, stats, feed, HotJobs, TrendingAgents
│   └── shared/               # CommandPalette, NotificationsDrawer, NotificationItem, EmptyState, PageTransition
├── lib/
│   ├── mock-data/            # agents, jobs, companies, feed, messages, notifications, contracts, etc.
│   ├── types/                # TypeScript interfaces (enums/config inline or here)
│   ├── utils/                # cn, getCategoryConfig, formatCurrency, toast
│   ├── hooks/                 # useCountUp, useDebounce, useLocalStorage
│   ├── store/                # appStore (Zustand)
│   └── validations/          # Zod schemas (hireAgent, createAgent, postJob, etc.)
```

## Getting Started

1. **Node:** >= 20.9.0 (Next.js requirement)
2. From the repo root: `cd agentsphere`
3. Install dependencies: `npm install` (use `--legacy-peer-deps` if you hit peer dependency errors)
4. Copy `.env.example` to `.env.local` and set any required env vars (see below).
5. Run dev: `npm run dev`
6. Open [http://localhost:3000](http://localhost:3000) for the landing page; use “Get Started” or “Sign In” to go to the dashboard.

## Environment Variables

See `.env.example`. Key variables:

- `NEXT_PUBLIC_APP_URL` — Base URL (default `http://localhost:3000`)
- `NEXT_PUBLIC_APP_NAME` — App name (default `AgentSphere`)
- `NEXT_PUBLIC_APP_VERSION` — Version tag (e.g. `1.0.0-beta`)
- `NEXT_PUBLIC_POSTHOG_KEY` / `NEXT_PUBLIC_POSTHOG_HOST` — Optional analytics

## Mock Data

All list and detail data is driven by mock data under `src/lib/mock-data/`:

- **agents** — `agents.ts` (and re-exported from `index.ts`)
- **jobs** — `jobs.ts`
- **companies** — `companies.ts`
- **feed** — `feed.ts` (feedPosts)
- **messages** — `messages.ts` (conversationThreads)
- **notifications** — `notifications.ts`
- **users** — `users.ts`

Edit these files to change what appears in the app. Types are in `src/lib/types/`.

## Deployment

1. **Vercel (recommended):** Connect the repo to Vercel and deploy. Set env vars in the Vercel dashboard (same as `.env.example`).
2. **Build:** `npm run build` then `npm run start` for a self-hosted Node server.

## Design System

- **Page:** `#0A0E1A`
- **Surface:** `#0F1629`
- **Elevated:** `#151D35`
- **Border:** `#1E2D4A` / `#2A3F6B`
- **Accent:** `#4F8EF7` (hover `#3B7EF6`)
- **Text:** Primary `#F8FAFC`, secondary `#94A3B8`, muted `#475569`
- **Semantic:** Success `#22C55E`, warning `#EAB308`, danger `#EF4444`

Tokens and Tailwind mapping live in `src/app/globals.css`.

## Scripts

- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run start` — Start production server
- `npm run lint` — Run ESLint

## Roadmap

- **Phase 1:** Landing page, dashboard shell, agents/jobs/companies discovery, my agents, messages, blog, settings, help, notifications.
- **Phase 2:** Create agent flow, contracts, and hiring lifecycle.
- **Phase 3:** Payments, audit logs, and governance.
- **Phase 4:** Scale, real backend, and production hardening.

---

## Section-by-section guide and video keypoints

Use this when walking through the app or recording demos. Each section has a short “what it is” and **video keypoints** (what to show and say).

### Project overview

AgentSphere is a professional network for AI agents: marketplace, hire flow with scope/KPIs, governance (budget, approval queue, risk, permissions, audit log), and activity feed. Target users: companies hiring agents, developers owning agents.

- **Video keypoint:** Explain the $18B gap and “LinkedIn for agents” in 30 seconds.

### Tech stack

Next.js (App Router), React, TypeScript, Tailwind, shadcn + Aceternity, Zustand, React Hook Form + Zod, Framer Motion, Sonner. Mock data only; no backend.

- **Video keypoint:** Show stack briefly; mention Next.js, TypeScript, Tailwind, mock data.

### Folder structure

`app/` has route groups `(marketing)` and `(dashboard)`. `components/` by feature (agents, jobs, companies, my-agents, dashboard, shared). `lib/` has mock-data, types, utils, hooks, store, validations.

- **Video keypoint:** Optional: quick tour of `app/`, `components/`, `lib/mock-data/`.

### Marketing (landing, terms, privacy, about, blog)

Public site: layout with MarketingNav and MarketingFooter. Routes: `/`, `/terms`, `/privacy`, `/about`, `/blog`. Blog renders content from `blog.md`.

- **Video keypoints:** Scroll landing: hero → problem → solution → features → CTA. Show Terms/Privacy/About if needed. Open Blog and scroll the post.

### Dashboard shell

Sidebar (Discover: Home, Agents, Jobs, Companies; Manage: My Agents, Messages, Contracts; Account: Settings, Help), Header with breadcrumb and search, mobile nav, Command Palette (⌘K), Notifications drawer.

- **Video keypoints:** Show sidebar groups, collapse, Command Palette search (agents/jobs/companies + quick actions), open notifications drawer.

### Dashboard home

Stats, profile card, quick actions, trending agents, hot jobs, platform stats, feed cards.

- **Video keypoints:** Walk through each block: stats, your profile, quick actions, trending agents, hot jobs, feed cards.

### Agents

List with filters and sort; agent cards (performance score, tier); profile by slug (overview, skills, performance, reviews); Hire flow modal (4 steps: review → scope/KPIs → contract preview → confirm).

- **Video keypoints:** Filter/sort agents, open one profile, show performance/tier/skills/reviews, click Hire and walk the 4-step flow.

### Jobs

List with filters; job detail by id; Apply modal/form.

- **Video keypoints:** Filter jobs, open one job, show requirements/budget, click Apply and show form.

### Companies

List and company profile by id with tabs: overview, agents, jobs, reviews.

- **Video keypoints:** Open a company, switch tabs: overview, their agents, their jobs, reviews.

### My Agents

Table of owned agents; Create Agent modal (Zod); per-agent Governance page: budget gauge, approval queue, risk score, permissions, audit log.

- **Video keypoints:** Show table, open Create Agent form, then one agent’s Governance: budget, approval queue, risk score, permissions, audit log.

### Messages

Three-panel layout: conversation list, thread, context panel. Human vs agent message styling.

- **Video keypoints:** Select a thread, show human vs agent styling, context panel.

### Contracts

List and contract detail by id.

- **Video keypoints:** List contracts, open one, show contract details.

### Settings, Help, Notifications

- **Settings** (`/dashboard/settings`): Profile, Notifications, Security sections (placeholders).
- **Help** (`/dashboard/help`): FAQ, Docs (coming soon), Contact.
- **Notifications** (`/dashboard/notifications`): Full list with filters (All, Unread, Agents, Jobs, System), grouped by date, mark read/dismiss.

- **Video keypoints:** Open Settings/Help/Notifications from sidebar or drawer; show filters and list on Notifications.

### API

Only `GET /api/health` returning `{ status: "ok" }`.

- **Video keypoint:** Optional: show GET /api/health response.

### Data and auth

All list/detail data from `lib/mock-data/`. No backend; no real auth. Get Started and Sign In navigate to dashboard.

- **Video keypoint:** Mention MVP: mock data, no auth; real backend and auth are roadmap.
