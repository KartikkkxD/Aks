# Aks — Your private reflection space

A minimalist behavioral journaling app. Calm. Cinematic. Typography-first.

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production

```bash
npm run build
npm start
```

---

## Deploy to Vercel (recommended)

```bash
npm install -g vercel
vercel deploy
```

Or connect your GitHub repo at [vercel.com](https://vercel.com) for automatic deploys.

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout + metadata
│   └── page.tsx            # Main page (three-column layout)
├── components/
│   ├── sidebar/
│   │   └── Sidebar.tsx     # Left nav + life spaces
│   ├── journal/
│   │   ├── MainContent.tsx # Center column orchestrator
│   │   ├── MoodSelector.tsx
│   │   ├── QuickCapture.tsx
│   │   ├── EntriesList.tsx
│   │   ├── EntryCard.tsx
│   │   └── EditorModal.tsx # Full-screen writing experience
│   ├── right-panel/
│   │   └── RightPanel.tsx  # Observations, goal, memories
│   └── ui/
│       └── SpaceBadge.tsx  # Reusable space tag components
├── lib/
│   ├── types.ts            # TypeScript types
│   ├── constants.ts        # Life spaces, sample data
│   ├── store.ts            # Zustand store (persisted)
│   └── utils.ts            # Helpers (date format, word count, etc.)
└── styles/
    └── globals.css         # Design tokens + Tailwind base
```

---

## Tech Stack

- **Next.js 15** App Router
- **TypeScript**
- **Tailwind CSS** with custom design tokens
- **Framer Motion** for subtle transitions
- **Zustand** with localStorage persistence
- **date-fns** for date formatting
- **lucide-react** for icons

---

## Features (Phase 1)

- ✅ Three-column layout: sidebar / journal / reflection panel
- ✅ Life spaces (Personal, Professional, Social, Creative, Private)
- ✅ Space filtering via sidebar
- ✅ Mood check-in
- ✅ Quick capture with ⌘+Return shortcut
- ✅ Full editor modal with word count
- ✅ Entry cards with expand-in-place reading
- ✅ Persisted entries across sessions (localStorage)
- ✅ Behavioral observation panel (static, Phase 2 will wire to AI)
- ✅ Resurfaced memories panel
- ✅ Goal focus tracker

## Phase 2 (coming)

- AI-powered pattern observation via Anthropic API
- Auth + cloud sync
- Full entry page at `/entry/[id]`
- Space-filtered calendar view
- Export as markdown
