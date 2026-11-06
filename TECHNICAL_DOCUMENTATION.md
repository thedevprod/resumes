# cvlyom Technical Documentation

## 1. System Summary

cvlyom is a Next.js App Router application deployed as a Cloudflare Worker through OpenNext. It provides multilingual resume editing, template rendering, account storage, PDF export, one-time PayPal plans, and server-enforced activity-based refunds.

The production host is `https://cvlyom.online`.

### Primary runtime components

- **Next.js 16.4.5** for pages, server components, route handlers, and client components.
- **React 19.3** for editor and dashboard interactions.
- **Zustand** for client-side resume editing state.
- **Drizzle ORM** for D1 and local SQLite access.
- **Cloudflare Workers** as the production runtime.
- **Cloudflare D1** for users, resumes, purchases, and download activity.
- **Cloudflare R2** for profile image storage when the binding is available.
- **Cloudflare Browser Rendering** with `@cloudflare/puppeteer` for PDF generation.
- **Google OAuth** for account authentication.
- **PayPal Orders v2** for one-time payments and capture refunds.

## 2. Application Structure

```text
src/app/
  page.tsx                         Landing page
  dashboard/page.tsx               Authenticated resume dashboard
  editor/[id]/page.tsx             Editor entry point
  render/[id]/page.tsx             Minimal print/PDF render page
  refund/page.tsx                  Public refund policy
  api/
    auth/                          Guest, Google OAuth, session, logout
    paypal/                        PayPal checkout, verification, webhook
    stripe/                        Backward-compatible PayPal forwarding routes
    resumes/                       Resume CRUD, duplicate, PDF export
    refunds/                       Refund eligibility and PayPal refund execution
    upload/                        Profile image validation and storage
    user/                          Account operations

src/components/
  landing/                         Marketing and guest entry UI
  dashboard/                       Resume library and plan UI
  editor/                          Forms, editor shell, preview, theme controls
  templates/                       Resume template implementations
  legal/                           Cookie consent and settings

src/lib/
  auth/                            Edge-compatible signed JWT sessions
  db/                              Drizzle schema and local/D1 adapter
  data/                            Starter resume data and defaults
  hooks/                           Debounced auto-save
  i18n/                            Interface translations
  store/                           Zustand editor store
  types/                           Resume and customization contracts
  utils/                            Fonts, RTL, template, and pagination helpers

drizzle/migrations/                D1 SQL migrations
wrangler.toml                      Worker and Cloudflare binding configuration
```

## 3. User Flows

### 3.1 Guest flow

1. User starts guest mode through `/api/auth/guest`.
2. The server signs a temporary JWT session with `isGuest: true`.
3. `/editor/guest` loads language-specific sample content in memory.
4. Guest edits remain client-side and can be previewed.
5. Guest users cannot persist resumes, upload assets, purchase plans, or export PDFs.
6. The editor shows a sign-in prompt when a guest attempts a protected action.

Guest sessions use an HTTP-only cookie with a 24-hour lifetime.

### 3.2 Google account flow

1. `/api/auth/google` generates a random OAuth state and stores it in an HTTP-only cookie.
2. The user authenticates with Google.
3. `/api/auth/callback/google` validates the state, exchanges the code, and creates or updates the local user.
4. A signed JWT session cookie is issued.
5. Authenticated pages and APIs use `getRequestSession()` to resolve the session.

### 3.3 Resume editing flow

1. `/editor/[id]` loads a user-owned resume or a guest sample.
2. `EditorInitializer` hydrates the Zustand store.
3. `ResumeEditor` renders content forms, reordering, theme controls, and preview.
4. `useAutoSave(800)` sends serialized content and customization to `PUT /api/resumes/[id]` after an 800 ms quiet period.
5. The server verifies ownership before updating `contentJson`, `customizationJson`, title, language, or template ID.

### 3.4 PDF export flow

1. The authenticated client requests `/api/resumes/[id]/pdf` or opens `/render/[id]?action=print`.
2. The PDF API verifies ownership and records a download in `resume_downloads`.
3. If Browser Rendering is available, the server opens `/render/[id]?token=INTERNAL_SECRET` in a browser session.
4. The render route validates the internal token or the user session and renders `ResumeDocument` with `isPrint` enabled.
5. Puppeteer waits for `networkidle0` and generates a background-preserving PDF.
6. If remote Browser Rendering is unavailable, the API returns a client fallback render URL.

Direct user print-render requests with `action=print` are also recorded, because the dashboard exposes that route as an export path.

## 4. Template and Rendering System

`ResumeDocument` is the template router and pagination owner. It accepts:

```ts
{
  content: ResumeContent;
  customization: ResumeCustomization;
  language: ResumeLanguage;
  templateId: TemplateId | string;
  scale?: number;
  isPrint?: boolean;
}
```

The current catalog contains 35 master template IDs plus legacy IDs kept for backward compatibility. `ResumeDocument` maps newer designs to shared archetypes where appropriate, allowing old saved resumes to continue rendering.

Every template should:

- Consume the shared `ResumeContent` and `ResumeCustomization` contracts.
- Respect `dir="rtl"` for Arabic.
- Mark indivisible cards with `resume-card`, `resume-break-avoid`, and/or `data-break-id`.
- Avoid introducing fixed-height content containers that can clip resume text.
- Keep print rendering free of application navigation.

### Preview pagination

The interactive preview uses a hidden probe to measure the natural document layout. It identifies explicit break units, section headers, and cards, then calculates spacer offsets before rendering the visible document.

The visible multi-page preview uses one flowing document tree with page-sized visual bands. It does not duplicate the full template into multiple fixed-height `overflow-hidden` sheets. This prevents layout drift, font reflow, and card clipping between the probe and visible pages.

Print CSS uses:

- `@page` for A4 or Letter sizing.
- `break-inside: avoid` and `page-break-inside: avoid` for resume cards, list items, tables, and explicit break units.
- `break-after: avoid` for section headings.
- `overflow: visible` for document containers.

## 5. Data Model

The primary Drizzle schema is in `src/lib/db/schema.ts`.

### `users`

- `id`: Google/local user ID.
- `email`, `name`, `avatarUrl`.
- `plan`: `free`, `plus`, or `full`.
- `stripeCustomerId`: legacy column name currently used for the PayPal payer identifier or payment identifier.
- `stripeSubscriptionId`: legacy compatibility column.
- `subscriptionStatus`: `none` or `lifetime` in the current one-time plan flow.
- `createdAt`.

### `resumes`

- `id`, `userId`, `title`.
- `language`, `templateId`.
- `contentJson`: serialized `ResumeContent`.
- `customizationJson`: serialized `ResumeCustomization`.
- `createdAt`, `updatedAt`.

### `plan_purchases`

- `userId`, `plan`.
- `providerOrderId`, `providerCaptureId`.
- `amountCents`, `currency`.
- `capturedAt`.
- `baselineResumeIdsJson`: resume IDs that existed before payment.
- `status`: normally `active`, `refund_pending`, or `refunded`.
- `refundAmountCents`, `refundReason`, `refundRequestedAt`, `refundedAt`.
- `createdAt`.

### `resume_downloads`

- `userId`.
- `resumeId`.
- `downloadedAt`.

The refund activity migration is `drizzle/migrations/0001_refund_activity.sql`.

## 6. API Reference

### Authentication

| Method | Route | Behavior |
| --- | --- | --- |
| `GET`/`POST` | `/api/auth/guest` | Create a temporary guest session |
| `GET` | `/api/auth/google` | Begin Google OAuth |
| `GET` | `/api/auth/callback/google` | Complete Google OAuth |
| `GET` | `/api/auth/session` | Return the current session |
| `POST` | `/api/auth/logout` | Clear the session |

### Resumes

| Method | Route | Behavior |
| --- | --- | --- |
| `GET` | `/api/resumes` | List the authenticated user’s resumes and plan limits |
| `POST` | `/api/resumes` | Create a resume if the plan quota allows it |
| `GET` | `/api/resumes/[id]` | Read a user-owned resume or authorized internal render data |
| `PUT` | `/api/resumes/[id]` | Update a user-owned resume |
| `DELETE` | `/api/resumes/[id]` | Delete a user-owned resume |
| `POST` | `/api/resumes/[id]/duplicate` | Duplicate a resume if quota allows it |
| `GET` | `/api/resumes/[id]/pdf` | Record and render an authenticated PDF export |

### Payments and refunds

| Method | Route | Behavior |
| --- | --- | --- |
| `POST` | `/api/paypal/checkout` | Create a PayPal order for Plus or Full |
| `POST` | `/api/paypal/verify` | Capture/verify a PayPal order and snapshot the baseline resumes |
| `POST` | `/api/paypal/webhook` | PayPal webhook endpoint |
| `GET` | `/api/refunds` | Evaluate current refund eligibility without refunding |
| `POST` | `/api/refunds` | Evaluate eligibility and execute a full or partial PayPal refund |
| `POST` | `/api/stripe/checkout` | Legacy alias forwarding to PayPal checkout |
| `POST` | `/api/stripe/verify` | Legacy alias forwarding to PayPal verification |
| `POST` | `/api/stripe/webhook` | Legacy endpoint reporting that Stripe payments are retired |

### Uploads

`POST /api/upload` accepts a multipart `file` field. It requires an authenticated non-guest session, limits files to 2 MB, allows JPEG/PNG/WebP, validates magic bytes, and writes to R2 when available.

## 7. Refund Evaluation

The refund evaluator in `src/app/api/refunds/route.ts` uses the latest active purchase for the authenticated user.

1. Load the purchase and calculate elapsed time from `capturedAt`.
2. Refuse after seven days.
3. Parse `baselineResumeIdsJson`.
4. Count resumes created after payment that are not in the baseline.
5. Count post-payment changes using `updatedAt`.
6. Count downloads after payment for resumes outside the baseline.
7. Apply the decision:
   - No new resume, no change, and no new-resume download: full refund.
   - Exactly one new resume, Plus plan, no change, and no new-resume download: 50% refund.
   - Everything else: refused.
8. Set the purchase to `refund_pending` before calling PayPal.
9. On success, mark it `refunded`; on failure, restore `active`.

The evaluator is intentionally server-side. The dashboard button is only a client entry point and cannot override the decision.

## 8. Security Boundaries

- Session tokens are signed using the project’s edge-compatible auth helpers and stored in HTTP-only cookies.
- OAuth state is stored in a short-lived HTTP-only cookie to reduce CSRF risk.
- Resume reads and writes check `userId` ownership.
- Internal render access requires the configured internal token or a valid owner session.
- Guest sessions cannot mutate persistent data, upload assets, purchase plans, or export PDFs.
- Uploads validate size, extension, MIME type, and file signature bytes.
- Render host validation prevents arbitrary internal render destinations in the PDF route.
- Refund activity is recorded on the server rather than trusting client state.

### Credential handling note

`wrangler.toml` contains deployment bindings and currently includes environment variables for the configured PayPal environment. Production credentials should be managed as Cloudflare secrets or environment configuration, rotated if exposed, and never copied into documentation or client code.

## 9. Cloudflare Configuration

`wrangler.toml` configures:

- Worker name: `multilingual-resume-builder`.
- OpenNext entrypoint: `.open-next/worker.js`.
- Custom domain route: `cvlyom.online`.
- D1 binding: `DB`, database `resumers`.
- R2 binding: `STORAGE_BUCKET`, bucket `resume-builder-assets`.
- Browser Rendering binding: `MY_BROWSER`.
- Static asset binding: `ASSETS`.

### Deployment sequence

```bash
# Apply any pending D1 migrations
npx wrangler d1 migrations apply resumers --remote

# Build the Next.js/OpenNext worker
npx opennextjs-cloudflare build

# Deploy the Worker and assets
npx wrangler deploy
```

When a D1 database already contains the legacy schema but has an empty `d1_migrations` ledger, do not rerun the initial table-creation migration. Record the already-existing legacy migration in the remote ledger, then apply only new migrations. Verify the table state before doing this in production.

## 10. Verification Checklist

```bash
npx tsc --noEmit
npm run lint
npm run build
npx wrangler d1 migrations list resumers --remote
curl -I https://cvlyom.online/
curl -I https://cvlyom.online/refund
curl -X POST -i https://cvlyom.online/api/refunds
```

Expected public checks:

- Landing page returns `200`.
- Refund page returns `200`.
- Unauthenticated refund requests return `401`.
- Authenticated refund decisions are based on D1 purchase and activity records.

## 11. Known Operational Constraints

- The current payment provider is PayPal; Stripe-named files and columns are compatibility leftovers.
- PayPal environment selection is controlled by `PAYPAL_ENVIRONMENT`; verify it is `live` before production sales.
- Full browser PDF verification requires the Cloudflare Browser Rendering binding.
- The repository contains some pre-existing lint warnings/errors in unrelated UI files; TypeScript compilation is the primary deployment gate.
- Browser screenshot automation depends on a configured browser-testing tool; route smoke tests remain available through HTTP requests.
