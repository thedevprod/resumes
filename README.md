# EdgeCV - Multilingual Resume Builder on Cloudflare

An interactive, multilingual resume builder web app (Arabic, English, French) with live preview, customizable templates, Google OAuth, persistent D1 storage, and PDF export, fully configured for Cloudflare deployment.

---

## 🚀 Key Features

### 1. Localization & Bidirectionality
- **Languages Supported:**
  - `ar` (Arabic, Native RTL)
  - `en` (English, LTR)
  - `fr` (French, LTR)
- **Decoupled Languages:** The editor interface language can be set independently from the resume document language (e.g., editing an Arabic resume with a French UI).
- **Variable Typography:**
  - Arabic: **Cairo** & **Tajawal** (full Arabic glyph and ligature coverage, zero disjointed glyphs)
  - Latin: **Inter**, **Roboto**, **Merriweather**
- **Native RTL Layouts:** Dynamic bi-directional layouts with automatic alignment mirroring in `dir="rtl"`.

### 2. Form Editor & State Management
- **Modular Sections:**
  - Personal Information (with Cloudflare R2 zero-egress avatar upload)
  - Work Experience (roles, company, date ranges, current job toggle, rich descriptions)
  - Education (degrees, institutions, field of study, honors)
  - Skills (proficiency levels 1–5, categories)
  - Languages (native, fluent, professional working proficiency)
  - Key Projects (tech stacks, URLs, highlights)
  - Custom Sections (certifications, publications, honors)
- **Section Reordering:** Dynamic section reordering stored as key array `sectionOrder: string[]`.
- **Debounced Auto-Save (800ms):** Automatically syncs client modifications to Cloudflare D1 via `/api/resumes/[id]`.

### 3. Template System & Customization
- **3 Swappable Templates:**
  1. `Modern`: Two-column sidebar layout (correctly mirrored in RTL).
  2. `Classic`: Single-column editorial layout with horizontal dividers.
  3. `Minimalist`: Executive monochrome/high-contrast layout.
- **Theme Controls:**
  - Primary Accent Color (`--primary-color`) with curated palettes & custom color picker
  - Variable Typography selector
  - Margin & Spacing Density (`compact`, `normal`, `spacious`)
  - Font Size Scaling (`sm`, `base`, `lg`)

### 4. Database & User Row Isolation (Cloudflare D1 + Drizzle ORM)
- Database: **Cloudflare D1 (Serverless SQLite)** queried via **Drizzle ORM**.
- **Strict User Isolation:**
  - Users can only read, create, update, or delete resumes where `user_id == session.user.id`.
  - Verified with automated test suites.

### 5. Authentication (Edge-Compatible JWT & Google OAuth)
- **Google OAuth:** Redirects to Google OAuth consent screen and exchanges tokens on callback.
- **Edge Sessions:** High-performance signed JWT cookies via `jose` Web Crypto API.
- **Quick Demo Login:** One-click demo mode with seed resumes in Arabic, English, and French for instant testing.

### 6. PDF Export Pipeline
- **Dedicated Minimal Render Route:** `/render/[id]?token=INTERNAL_SECRET`
  - Zero navbar, zero toolbars, clean standalone document.
  - Formatted strictly for A4 (`210mm x 297mm` / `1240 x 1754` at 150 DPI).
- **Cloudflare Browser Rendering API (`@cloudflare/puppeteer`):**
  - Viewport set to `1240 x 1754`.
  - Wait condition `networkidle0` to ensure web fonts hydrate fully.
  - Generates PDF with `{ format: 'A4', printBackground: true, margin: { top: 0, bottom: 0, left: 0, right: 0 } }`.
- **Client Fallback:** In-browser print/PDF export trigger.

---

## 🛠 Project Structure

```
├── drizzle/
│   └── migrations/                  # Generated SQL migrations for Cloudflare D1
│       └── 0000_vengeful_living_lightning.sql
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/                # Google OAuth, demo login, session, logout
│   │   │   ├── resumes/             # D1 Resumes CRUD, duplication, PDF export
│   │   │   └── upload/              # Cloudflare R2 / avatar image upload
│   │   ├── dashboard/               # Resumes management dashboard
│   │   ├── editor/[id]/             # Interactive live resume editor
│   │   ├── render/[id]/             # Dedicated minimal render route for Puppeteer
│   │   ├── globals.css              # A4 print styles, fonts, RTL definitions
│   │   ├── layout.tsx               # Root HTML layout with Google Font links
│   │   └── page.tsx                 # Multilingual landing page
│   ├── components/
│   │   ├── dashboard/               # Dashboard UI components
│   │   ├── editor/                  # Form sections, theme customizer, section reorder
│   │   ├── landing/                 # Landing page presentation
│   │   └── templates/               # Modern, Classic, Minimalist templates
│   └── lib/
│       ├── auth/                    # Edge JWT session & Google OAuth helpers
│       ├── data/                    # Starter sample data in AR, EN, FR
│       ├── db/                      # Drizzle D1 / SQLite schema & connection adapter
│       ├── hooks/                   # useAutoSave (800ms debounce)
│       ├── i18n/                    # UI Localization dictionaries (EN, FR, AR)
│       ├── store/                   # Zustand resume state management
│       ├── types/                   # TypeScript & Zod schemas
│       └── utils/                   # RTL and font helpers
├── drizzle.config.ts                # Drizzle ORM configuration
├── next.config.ts                   # Next.js App Router configuration
├── package.json
└── wrangler.toml                    # Cloudflare D1, R2, Puppeteer configuration
```

---

## 💻 Local Development

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Build for production
npm run build
npm start
```

Visit [http://localhost:3000](http://localhost:3000) (or custom port).

---

## ☁️ Cloudflare Deployment Guide

### 1. Create Cloudflare D1 Database
```bash
npx wrangler d1 create resume-builder-d1
```
Copy the generated `database_id` into `wrangler.toml`:
```toml
[[d1_databases]]
binding = "DB"
database_name = "resume-builder-d1"
database_id = "<your-d1-database-id>"
migrations_dir = "drizzle/migrations"
```

Apply database migrations:
```bash
npx wrangler d1 migrations apply resume-builder-d1 --remote
```

### 2. Create Cloudflare R2 Storage Bucket
```bash
npx wrangler r2 bucket create resume-builder-assets
```

### 3. Enable Cloudflare Browser Rendering (Puppeteer)
Ensure Cloudflare Browser Rendering is enabled in your Cloudflare dashboard and bound in `wrangler.toml`:
```toml
[browser]
binding = "MY_BROWSER"
```

### 4. Set Environment Secrets
```bash
npx wrangler secret put JWT_SECRET
npx wrangler secret put INTERNAL_SECRET
npx wrangler secret put GOOGLE_CLIENT_ID
npx wrangler secret put GOOGLE_CLIENT_SECRET
```

### 5. Deploy
```bash
npx wrangler deploy
# Or for Cloudflare Pages with OpenNext:
npx @opennextjs/cloudflare
```
