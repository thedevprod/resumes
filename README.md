# cvlyom Resume Studio

cvlyom is a multilingual resume and CV studio for creating recruiter-ready documents in Arabic, English, and French. It combines an interactive editor, a large template catalog, native RTL support, live pagination-aware preview, and PDF export on Cloudflare.

Production site: [cvlyom.online](https://cvlyom.online)

## What The Website Does

### Resume creation

- Start as a guest or sign in with Google.
- Create, edit, duplicate, delete, and manage multiple resumes according to the active plan.
- Use starter content in Arabic, English, or French.
- Edit personal information, summary, work experience, education, skills, languages, projects, and custom sections.
- Rename custom sections and reorder sections visually.
- Automatically save edits to the database with an 800 ms debounce.

### Multilingual documents

- Resume document languages: Arabic, English, and French.
- Independent interface language switching for English, French, and Arabic.
- Native Arabic right-to-left layout mirroring with bidirectional text handling.
- Arabic font options including Cairo, Tajawal, Amiri, Almarai, and Changa.
- Latin font options including Inter, Roboto, Merriweather, Playfair Display, Outfit, Lora, and JetBrains Mono.

### Template and visual customization

- 35 master template designs plus legacy-compatible template IDs.
- Corporate, ATS, executive, technical, academic, editorial, creative, product, research, timeline, and portfolio directions.
- Template switching from the editor and dashboard creation flow.
- Primary and accent colors, font family, font size, heading size, line height, letter spacing, density, page margins, paper format, paper tone, header style, header layout, card style, avatar size, icon visibility, date badges, skill display, and page numbers.
- Custom paper formats for A4 and US Letter.

### Preview and export

- Live resume preview with zoom controls and keyboard shortcuts.
- Single flowing multi-page preview that avoids duplicating content into clipped fixed-height sheets.
- Section-aware pagination with `break-inside: avoid` and `page-break-inside: avoid` rules for cards and list units.
- Dedicated print/render route without application chrome.
- High-resolution PDF export through Cloudflare Browser Rendering and Puppeteer.
- Browser print fallback when the remote browser binding is unavailable.
- Authenticated PDF and print-render downloads are recorded for refund-policy enforcement.

### Account, payments, and refunds

- Google OAuth accounts with signed, HTTP-only JWT session cookies.
- Guest preview mode with a temporary 24-hour guest session.
- One-time PayPal plans:
  - Free: one resume.
  - Plus: up to three resumes.
  - Full: unlimited resumes.
- Server-side plan limits for creation and duplication.
- Seven-day activity-based refund policy:
  - Full refund when no additional resume was created, no resume was changed, and no new resume was downloaded.
  - 50% Plus refund when exactly one additional resume was created but not changed or downloaded.
  - Refund refused after a newly-created resume download, post-payment edit, excess resume creation, or the seven-day window.
- Refund eligibility and PayPal refund execution are handled by `/api/refunds`.

### Asset handling and privacy

- Profile image uploads accept JPEG, PNG, and WebP only.
- Uploads are limited to 2 MB and validated using MIME type, extension, and file signature bytes.
- Cloudflare R2 is used when available, with an edge-safe base64 fallback.
- Users can delete their account and associated resumes.
- Resume and account API queries enforce user ownership checks.

## Main Routes

| Route | Purpose |
| --- | --- |
| `/` | Landing page and guest/sign-in entry point |
| `/dashboard` | Authenticated resume library, plan controls, and refund action |
| `/editor/[id]` | Interactive resume editor |
| `/render/[id]` | Minimal document render and browser-print route |
| `/refund` | Public seven-day refund policy |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |
| `/cookies` | Cookie policy and consent controls |

## Technology

- Next.js App Router 16.4.5
- React 19.3
- TypeScript
- Tailwind CSS 4 and custom CSS tokens
- Zustand for editor state
- React Hook Form and Zod for form validation
- Drizzle ORM
- Cloudflare Workers via OpenNext
- Cloudflare D1 for relational persistence
- Cloudflare R2 for profile assets
- Cloudflare Browser Rendering with `@cloudflare/puppeteer`
- Google OAuth
- PayPal one-time order capture and refunds

## Project Layout

```text
src/app/                         App Router pages and API routes
src/components/                 Landing, dashboard, editor, legal, and templates
src/lib/auth/                   JWT sessions and OAuth helpers
src/lib/db/                     Drizzle schema and D1/local adapters
src/lib/data/                   Arabic, English, and French starter resumes
src/lib/hooks/                  Auto-save and editor hooks
src/lib/i18n/                   Interface translations
src/lib/store/                  Zustand resume store
src/lib/types/                  Resume, style, plan, and validation types
src/lib/utils/                  Fonts, directions, pagination helpers
drizzle/migrations/             D1 SQL migrations
wrangler.toml                   Cloudflare Worker, D1, R2, and Browser bindings
TECHNICAL_DOCUMENTATION.md      Engineering architecture and operations reference
```

## Local Development

```bash
npm install
npm run dev
```

Useful checks:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

The local app runs at [http://localhost:3000](http://localhost:3000). Guest editor testing is available at `/editor/guest`.

## Cloudflare Deployment

The repository is configured for the OpenNext Worker defined in `wrangler.toml`.

```bash
npx wrangler d1 migrations apply resumers --remote
npx opennextjs-cloudflare build
npx wrangler deploy
```

The production Worker uses the `DB`, `STORAGE_BUCKET`, `MY_BROWSER`, and `ASSETS` bindings. Keep payment credentials and session secrets in Cloudflare environment configuration; do not commit new credentials to source control.

See [TECHNICAL_DOCUMENTATION.md](TECHNICAL_DOCUMENTATION.md) for request flows, data models, API details, refund evaluation, security boundaries, and operational guidance.
