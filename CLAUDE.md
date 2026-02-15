# Murder Mystery Party Management PWA

## Tech Stack
- React 19 + TypeScript + Vite
- Tailwind CSS v4 (CSS custom properties for per-event theming)
- TanStack Query + React Context (auth + theme only)
- Supabase (Postgres + Auth + RLS) — browser client is auth-only
- Netlify Functions (all data CRUD via service role key)
- vite-plugin-pwa

## Architecture
- Browser never uses Supabase service role key
- All data operations go through Netlify Functions at `netlify/functions/`
- Supabase browser client (`src/lib/supabase.ts`) handles auth only
- Themes use CSS custom properties set by ThemeProvider

## Dev Commands
```bash
supabase start           # Start local Supabase (Docker)
npm run dev              # Vite dev server + Netlify Functions emulation
npm run build            # Production build
supabase db reset        # Reset DB and rerun migrations + seed
```

## Project Structure
- `src/types/` — TypeScript type definitions
- `src/lib/` — Supabase client, API helpers
- `src/hooks/` — TanStack Query hooks
- `src/context/` — Auth and Theme contexts
- `src/components/` — UI, layout, auth, events, rsvp, themes
- `src/pages/` — Route page components
- `netlify/functions/` — Serverless API functions
- `supabase/` — Migrations, seed data, config
