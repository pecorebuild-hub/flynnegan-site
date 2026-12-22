# Agent notes

- Public gallery layout mirrors Cargo: left nav, dark `#191919`, work blocks with series/buy/gallery lightbox.
- Content CRUD goes through `src/lib/content/store.ts`. Source of truth is Neon Postgres (`site_documents` JSON) via `DATABASE_URL`; Blob/local JSON are mirrors only.
- Admin password is `ADMIN_PASSWORD`; session cookie via jose in `src/lib/auth.ts`.
- Prodigi is SKU carrier lookup only, not an artwork catalogue.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
