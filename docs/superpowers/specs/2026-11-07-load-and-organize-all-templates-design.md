# Load and Organize All 48 Templates Design

## Intent & Why
The resumes application contains 48 distinct resume templates (10 standalone implementations in `src/components/templates/` and 38 unique template variants inside `src/components/templates/AdditionalTemplates.tsx`).
Currently, only 35 preset IDs are displayed on the website, and many additional templates are shadowed or aliased to generic fallbacks in `ResumeDocument.tsx` (for example, `summit` rendering `ExecutiveTemplate`, `editorial` rendering `NewspaperTemplate`, `orbit` rendering `CobaltTemplate`).
The goal is to load, verify, and organize all 48 templates into intuitive categories so that every single template can be previewed, selected, customized, and printed reliably.

## Scope & Inventory

### All 48 Templates:
1. **Core / Standalone (10)**:
   - `modern` (Modern Executive)
   - `classic` (Classic Corporate)
   - `minimal` (Minimalist Clean)
   - `executive` (Executive Board)
   - `compact` (Compact Technical)
   - `creative` (Creative Portfolio)
   - `tech` (Developer Terminal)
   - `elegant` (Academic & Editorial)
   - `timeline` (Visual Timeline)
   - `startup` (Startup & Product)
2. **Specialized Archetypes (38)**:
   - `editorial` (Editorial Magazine)
   - `swiss` (Swiss High-Grid)
   - `monochrome` (Monochrome Gallery)
   - `noir` (Noir Obsidian Gold)
   - `academic` (Academic Ivy Scholar)
   - `portfolio` (Portfolio Cyan Studio)
   - `ats` (Universal ATS Standard)
   - `bold` (Bold Signal Neobrutalist)
   - `zen` (Tokyo Zen Whitespace)
   - `metrics` (Metrics & Data Analyst)
   - `orbit` (Orbit Systems Asymmetric)
   - `newspaper` (Broadsheet Newspaper)
   - `architect` (Architectural Blueprint)
   - `consultant` (McKinsey Strategy Advisor)
   - `healthcare` (Clinical Physician & Care)
   - `legal` (Formal Legal Counsel)
   - `film` (Cinema & Film Producer)
   - `product` (Silicon Product Manager)
   - `research` (Research Fellow Publications)
   - `quiet` (Quiet Restrained Minimal)
   - `contrast` (Contrast Lime High-Impact)
   - `cobalt` (Cobalt Cloud Infrastructure)
   - `terracotta` (Terracotta Studio Clay)
   - `gridline` (Gridline Monospace Technical)
   - `prism` (Vibrant Prism Gradient)
   - `aurora` (Aurora Nordic Emerald)
   - `nexus` (Nexus Modular Node Rail)
   - `catalyst` (Catalyst High-Growth Operator)
   - `vanguard` (Vanguard Wall Street Executive)
   - `summit` (Summit Alpine Leadership)
   - `matrix` (Cyber Terminal Console)
   - `harmony` (Harmony Balanced Wellness)
   - `glacier` (Glacier Ice Clean)
   - `velvet` (Velvet Luxury Couture)
   - `beacon` (Beacon Product Roadmap)
   - `ember` (Ember Sunset Gradient)
   - `quantum` (Quantum AI & Deep-Tech)
   - `heritage` (Heritage Prestige Double-Rule)

## Categorization (6 Curated Collections):
1. **ATS & Standard**: `ats`, `classic`, `compact`, `modern`, `ats_classic`, `ats_modern`, `ats_executive`, `ats_compact`, `europass_clean`, `uk_chronological`, `canadian_professional`
2. **Executive & Corporate**: `executive`, `summit`, `vanguard`, `consultant`, `catalyst`, `corporate_director`, `wall_street`, `mckinsey_strategy`
3. **Tech & Developer**: `tech`, `matrix`, `terminal_cli`, `devops_cloud`, `cobalt`, `orbit`, `nexus`, `quantum`, `metrics`, `gridline`, `fullstack_code`, `cyber_matrix`, `data_scientist`
4. **Creative & Design**: `creative`, `portfolio`, `prism`, `vibrant_prism`, `bold`, `neo_brutalist`, `film`, `film_cinema`, `ember`, `prismatic_sunset`, `terracotta`, `terracotta_studio`, `art_director`
5. **Editorial & Minimal**: `editorial`, `newspaper`, `magazine_editorial`, `swiss`, `swiss_grid`, `minimal`, `zen`, `tokyo_zen`, `quiet`, `harmony`, `glacier`, `nordic_glacier`, `aurora`, `monochrome`, `monochrome_gallery`, `noir`, `velvet`, `paris_couture`, `contrast`, `berlin_industrial`
6. **Academic & Specialty**: `academic`, `oxford_scholar`, `research`, `research_fellow`, `heritage`, `legal`, `legal_counsel`, `healthcare`, `clinical_physician`, `architect`, `architectural_blueprint`, `timeline`, `visual_timeline`, `startup`, `silicon_vp`, `beacon`

## Architecture & Implementation Plan:
1. **Routing in `ResumeDocument.tsx`**:
   - Map every template ID directly to its dedicated component (e.g. `summit` -> `<SummitTemplate />`, `editorial` -> `<EditorialTemplate />`, `orbit` -> `<OrbitTemplate />`, `beacon` -> `<BeaconTemplate />`, etc.).
   - Support backwards compatibility with older preset IDs (`corporate_director`, `devops_cloud`, `magazine_editorial`, etc.).
2. **Presets Registry in `templatePresets.ts`**:
   - Register all 48 templates with complete metadata: name, category, archetype, description, tags, preview styling class, and signature styles (colors, fonts, header layout, etc.).
   - Map legacy aliases smoothly.
3. **Editor Template Selector `TemplateSelector.tsx`**:
   - Show the true total count of templates.
   - Filter seamlessly by category and search query.
   - Provide visual feedback for active template and instant preview.
4. **Dashboard `DashboardClient.tsx` & Types**:
   - Align the creation modal with the organized categories and full 48 templates.
   - Ensure `TemplateId` type in `src/lib/types/resume.ts` strictly allows all template IDs.
5. **Verification**:
   - TypeScript build check (`tsc --noEmit`).
   - Automated tests verifying that all 48 templates render without errors for sample content in both LTR (English) and RTL (Arabic).
