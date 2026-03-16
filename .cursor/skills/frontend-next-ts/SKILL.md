---
name: frontend-next-ts
description: Developer-friendly Next.js + TypeScript folder structure and App Router conventions. Includes full folder layout for new projects. Covers app/, components/, lib/, hooks/, types/, styles/, Server vs Client Components, and data fetching. Use when working on Next.js frontend or scaffolding a new Next.js + TypeScript app.
---

# Frontend Next.js + TypeScript

## Folder structure (developer-friendly — use for new projects)

```
project-root/
  app/
    layout.tsx               # Root layout (providers, metadata)
    page.tsx                  # Home /
    globals.css               # Or import from styles/
    (auth)/
      login/
        page.tsx
    (dashboard)/
      layout.tsx             # Optional: nested layout
      page.tsx
      users/
        page.tsx
    api/                      # Optional: Next.js API routes (BFF)
      ...
  components/
    ui/                       # Buttons, inputs, cards (shared primitives)
    layout/                   # Header, Sidebar, Footer
    forms/
  lib/
    api.ts                    # Base fetch/axios; API_BASE_URL
    auth.ts                   # Token, session helpers
    utils.ts                  # cn(), formatters, etc.
  hooks/
    useAuth.ts
    useDebounce.ts
  types/
    api.ts                    # API request/response types
    index.ts                  # Re-exports
  styles/
    variables.css             # CSS vars, theme
  public/
    favicon.ico
    images/
  next.config.js
  tsconfig.json               # Paths: "@/*" -> "./*"
```

- **app/** — File-based routing; each route folder has `page.tsx`; optional `layout.tsx`, `loading.tsx`, `error.tsx`. Use route groups `(auth)`, `(dashboard)` for layout segments without affecting URL.
- **components/** — Shared UI; group by domain (ui/, layout/, forms/). One component per folder with `index.tsx` or named file; colocate styles if needed.
- **lib/** — API client, auth, pure utils. Call backend from here; use in Server or Client Components as appropriate.
- **hooks/** — Custom hooks; use in Client Components or `'use client'` modules.
- **types/** — Shared TypeScript types; keep API and domain types in sync with backend.
- Path alias `@/` (e.g. `@/components/ui/Button`, `@/lib/api`).

## Server vs Client

- Default: Server Components. Use for data fetching and static content.
- Add `'use client'` at top of file for: useState/useEffect, context, browser APIs, event handlers that need client JS, or third-party client-only components.

## Data fetching

- Server: async `page.tsx` or server-side fetch; pass data as props.
- Client: use `lib` API helpers with fetch or TanStack Query inside a Client Component.
