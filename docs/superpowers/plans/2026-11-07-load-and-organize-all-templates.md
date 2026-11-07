# Load and Organize All 48 Templates Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Load, verify, organize, and activate all 48 resume templates across the entire website so that users can browse, select, preview, customize, and print any template.

**Architecture:** 
- Route each template ID directly to its component in `ResumeDocument.tsx` without shadowing.
- Expand `templatePresets.ts` to provide full rich metadata, category organization, signature styles, and preview badges for all 48 templates.
- Update `TemplateSelector.tsx` and `DashboardClient.tsx` to surface all 48 templates grouped by 6 clean categories with search and filters.
- Add an automated test suite verifying error-free rendering of every single template in both LTR (English) and RTL (Arabic).

**Tech Stack:** Next.js 15 (Turbopack/OpenNext), React 19, TypeScript, Tailwind CSS, Lucide icons.

**Spec:** `docs/superpowers/specs/2026-11-07-load-and-organize-all-templates-design.md`

## Global Constraints
- Preserve full backwards compatibility with existing saved resumes and legacy template IDs.
- Preserve Arabic RTL support, font pairing, and customization overrides across all templates.
- Ensure `npx tsc --noEmit` and build pass with 0 errors.

## Review Focus
1. Verify template ID routing: No template should be shadowed by another template.
2. Verify visual rendering: All 48 templates must render without throwing React exceptions or missing props.
3. Category filters: Every template must appear in its assigned category and in "All".
4. Search functionality: Searching by name, archetype, or tag must find the appropriate templates.
5. Print & PDF compatibility: Render route must correctly load the template passed in `templateId`.

---

### Task 1: Un-shadow and Route All 48 Templates in `ResumeDocument.tsx`

**Files:**
- Modify: `src/components/templates/ResumeDocument.tsx`

- [ ] Un-shadow all 17 templates in the switch statement:
  - `editorial`: `<EditorialTemplate ... />`
  - `summit`: `<SummitTemplate ... />`
  - `catalyst`: `<CatalystTemplate ... />`
  - `beacon`: `<BeaconTemplate ... />`
  - `gridline`: `<GridlineTemplate ... />`
  - `orbit`: `<OrbitTemplate ... />`
  - `nexus`: `<NexusTemplate ... />`
  - `quantum`: `<QuantumTemplate ... />`
  - `creative`: `<CreativeTemplate ... />`
  - `contrast`: `<ContrastTemplate ... />`
  - `elegant`: `<ElegantTemplate ... />`
  - `minimal`: `<MinimalTemplate ... />`
  - `quiet`: `<QuietTemplate ... />`
  - `harmony`: `<HarmonyTemplate ... />`
  - `aurora`: `<AuroraTemplate ... />`
  - `noir`: `<NoirTemplate ... />`
  - `heritage`: `<HeritageTemplate ... />`
  - And ensure each of the remaining templates (`modern`, `classic`, `executive`, `compact`, `tech`, `timeline`, `startup`, `swiss`, `monochrome`, `academic`, `portfolio`, `ats`, `bold`, `zen`, `metrics`, `newspaper`, `architect`, `consultant`, `healthcare`, `legal`, `film`, `product`, `research`, `cobalt`, `terracotta`, `prism`, `vanguard`, `matrix`, `glacier`, `velvet`, `ember`) routes to its own component.
- [ ] Preserve legacy aliases (e.g. `ats_classic` -> `AtsTemplate`, `ats_modern` -> `ModernTemplate`, `corporate_director` -> `ExecutiveTemplate`, etc.).
- [ ] Verify TypeScript compiles with no errors.

---

### Task 2: Expand and Organize `templatePresets.ts` for all 48 Templates

**Files:**
- Modify: `src/lib/data/templatePresets.ts`

- [ ] Add explicit preset configurations for all 48 templates with categories:
  - Category `ats`: `ats`, `classic`, `compact`, `modern` (+ legacy `ats_classic`, `ats_modern`, `ats_executive`, `ats_compact`, `europass_clean`, `uk_chronological`, `canadian_professional`)
  - Category `executive`: `executive`, `summit`, `vanguard`, `consultant`, `catalyst` (+ legacy `corporate_director`, `wall_street`, `mckinsey_strategy`)
  - Category `tech`: `tech`, `matrix`, `cobalt`, `orbit`, `nexus`, `quantum`, `metrics`, `gridline` (+ legacy `terminal_cli`, `devops_cloud`, `cyber_matrix`, `data_scientist`, `fullstack_code`)
  - Category `creative`: `creative`, `portfolio`, `prism`, `bold`, `film`, `ember`, `terracotta` (+ legacy `vibrant_prism`, `neo_brutalist`, `film_cinema`, `prismatic_sunset`, `terracotta_studio`, `art_director`)
  - Category `minimal`: `minimal`, `zen`, `quiet`, `harmony`, `glacier`, `aurora`, `swiss`, `editorial`, `newspaper`, `monochrome`, `noir`, `velvet`, `contrast` (+ legacy `tokyo_zen`, `swiss_grid`, `nordic_glacier`, `magazine_editorial`, `monochrome_gallery`, `paris_couture`, `berlin_industrial`)
  - Category `specialty`: `academic`, `research`, `heritage`, `legal`, `healthcare`, `architect`, `timeline`, `startup`, `beacon` (+ legacy `oxford_scholar`, `research_fellow`, `legal_counsel`, `clinical_physician`, `architectural_blueprint`, `visual_timeline`, `silicon_vp`)
- [ ] Ensure `getTemplatePreset(id)` returns exact match if present, before falling back through legacy maps.
- [ ] Verify with a script that all 48 IDs resolve properly and have valid presets.

---

### Task 3: Update `TemplateSelector.tsx` and UI Controls

**Files:**
- Modify: `src/components/editor/TemplateSelector.tsx`

- [ ] Update category filters to display accurate counts for all 48 templates across categories.
- [ ] Update header title and counter to reflect the full 48+ curated standards.
- [ ] Ensure search query covers name, category, archetype, description, and tags across all templates.
- [ ] Ensure selecting any template immediately updates the store, changes the active template indicator, and applies defaults cleanly.

---

### Task 4: Harmonize Dashboard & Landing Page Catalogs

**Files:**
- Modify: `src/components/dashboard/DashboardClient.tsx`
- Modify: `src/components/landing/LandingClient.tsx` (if needed)

- [ ] Ensure `DashboardClient.tsx` template selection modal uses all 48 templates with matching IDs and descriptions from `TEMPLATE_PRESETS`.
- [ ] Ensure creating a resume with any of the 48 templates initializes correctly and routes to `/editor/[id]` with that exact template.

---

### Task 5: Automated Testing & Verification

**Files:**
- Create: `src/components/templates/__tests__/allTemplates.test.tsx` (or a standalone verification script in `scripts/verify-templates.tsx`)

- [ ] Build a test script that renders all 48 templates using React SSR or testing library with:
  1. Full sample resume content
  2. Minimal resume content (empty optional fields)
  3. English language (`en` LTR)
  4. Arabic language (`ar` RTL)
- [ ] Run the verification script and verify 48/48 templates render without errors.
- [ ] Run `npx tsc --noEmit` and confirm type cleanliness.
