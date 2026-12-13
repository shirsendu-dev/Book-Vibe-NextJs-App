<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Book Vibe — agent notes

Single-app Next.js 16.3.8 / React 19 / TypeScript (strict, `@/*` → `src/*`). No monorepo, tests, CI, formatter, or `opencode.json`; `README.md` is stock create-next-app and stale — trust `package.json`, configs, and `src/`.

## Commands (verified)

- This machine's PowerShell blocks `npm.ps1` — use `npm.cmd` / `npx.cmd`. Dev: `npm.cmd run dev` (http://localhost:3000); also `build`, `start`, `lint`.
- No typecheck script: `npx.cmd tsc --noEmit`. Verify in order: lint → tsc → build. Baseline: lint 0 errors / 6 pre-existing unused-var warnings (`src/app/layout.tsx`, `src/app/listed-books/page.tsx`, `src/components/homepage/BookCard.tsx`); build passes. Don't churn unrelated files for those warnings.

## Architecture

- Entry: `src/app/layout.tsx` — client `BooksProvider` (`src/context/BookContext.tsx`) wraps `Navbar` + page + `ToastContainer`; `<html data-theme="light">`.
- Routes: `/` (Banner + first 6 books), `/books`, `/books/[bookId]`, `/listed-books` (client tabs/sort from context), `/pages-read` (client Recharts chart from context). Navbar links `/signin`/`/signup` have no routes — they 404.
- Styling is Tailwind v4 CSS-first (`src/app/globals.css`: `@import "tailwindcss"` + daisyUI `@plugin … themes: all`; `postcss.config.mjs` uses `@tailwindcss/postcss`). No `tailwind.config.*`.
- `next.config.ts`: `reactCompiler: true`; `images.remotePatterns` allows only `i.ibb.co.com` — all book covers live there; a new image host needs a config entry or `next/image` fails.

## Data: same JSON, three fetch strategies — change together or not at all

Source is static `public/booksData.json` (9 books; shape = `Book` in `src/types/bookType.ts` — note `BookCard.tsx` duplicates a local subset type instead of importing it).

1. Home (`components/homepage/Books.tsx`, client): relative `fetch("/booksData.json")`.
2. `/books` (server): builds origin from `await headers()` (`host` + `x-forwarded-proto`), `cache: "no-store"`, plus `export const dynamic = "force-dynamic"` so it never prerenders at build.
3. `/books/[bookId]` (server): ``fetch(`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/booksData.json`)`` — the only env var (gitignored `.env.local`); must be an origin with no trailing slash and must be set wherever deployed, or the fetch goes to `undefined/booksData.json`. Git history ("Deployment Issue fixed" ×3) is this seam biting — don't "simplify" one page in isolation; re-run `next build` and hit the detail route after touching it.

## State behaviour

- `readBooks`/`wishlist` in `BookContext` persist to `localStorage` under key `book-vibe-books` (via a `useSyncExternalStore` store in `src/context/BookContext.tsx`) — they survive refresh but are per-browser/per-origin only (localhost ≠ 127.0.0.1 storage), with no API sync; clearing site data resets them. `next.config.ts` sets `allowedDevOrigins: ['127.0.0.1']` so dev also hydrates at that origin.
- Duplicates are prevented per list at every layer: `ReadButton`/`WishlistButton` disable (labelled "Already …") once a book is added, `BookContext` dedupes by `bookId` on load/write and self-heals stored duplicates on mount, and Listed Books / Pages to Read dedupe before rendering. The same book can still be in both the read and wishlist lists.

## Next 16 specifics & traps

- Async APIs are the norm: `params: Promise<…>` (awaited) on `[bookId]`, async `headers()`, `LayoutProps<"/">` in the root layout. Read `node_modules/next/dist/docs/01-app/` (see managed block above) before using remembered Next patterns.
- Don't import `next/dist/…` internals (the unused `ScrollBehavior` import in `layout.tsx` is the existing wart).
- `CLAUDE.md` is just `@AGENTS.md` — edit this file only, and keep the managed block above verbatim (`next dev` upserts it).
- `book-vibe-resources/` is a broken gitlink (mode 160000, no `.gitmodules`; `git submodule status` fatals) holding design assets, not app code. It shows as pre-existing `?` dirt in `git status` — leave it alone unless the task is about it.
