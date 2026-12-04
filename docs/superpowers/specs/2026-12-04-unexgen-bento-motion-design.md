# Unexgen Bento Grid, Marquee & Pixel-Perfect UI/UX Redesign — Design Specification

**Date:** 2026-12-04  
**Project:** Unexgen Technology Pvt. Ltd. (`https://unexgentechnology.in`)  
**Status:** Ready for User Review (Builder Check Completed)

---

## 1. Intent & Why

Unexgen Technology engineers solar-powered cold storage, industrial HVAC, thermal energy storage, and solar EPC installations in Maharashtra, India. While the existing Next.js site has clean bones, accurate engineering calculators, and a distinct palette (`#0B3048` midnight teal, `#F2F0E9` soft pearl, `#B9F12F` neon lime), its visual presentation currently feels sparse and uneven:
- Upper and middle sections (`#services`, `#projects`, `#calculators`, `#about`) rely on bare `border-top` link rows and unframed text blocks.
- Container widths drift across sections (`76rem` `.wrap`, `80rem` `max-w-7xl`, `56rem` `max-w-4xl`, `48rem` `max-w-3xl`), breaking vertical grid alignment.
- Heading `clamp()` sizes jump too aggressively against body copy and tight card padding, and `Geist` loaded in `app/layout.tsx` is shadowed by `--type-sans` in `app/globals.css`.
- `ProductGallery` inside `BentoGrid` suffers from conflicting row sizing (`md:auto-rows-[18rem]` vs `.catalogue { grid-auto-rows: auto }`).
- Testimonials, FAQs, and Contact Us lack structured visual mass, interactive polish, and cohesive spacing.

The goal of this redesign is a **full-page cohesive UI/UX elevation** that preserves every real engineering fact, route, calculator formula, SEO schema, and WhatsApp enquiry workflow while transforming the layout into a pixel-perfect, high-trust industrial engineering showcase powered by asymmetric Bento grids, Magic UI–style marquees, and purposeful `motion` / ReactBits micro-interactions.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
1. **Pixel-perfect 4/8px spacing & container alignment:** Align every section on `/` and `/services/[slug]` to the shared `76rem` (`.wrap`) container with responsive fluid gutters (`clamp(1.25rem, 5vw, 4rem)`), consistent section vertical rhythm, and restrained border radii (`--radius: 0.625rem` / `10px` outer, `0.375rem` / `6px` inner controls).
2. **Harmonized typography & token hygiene:** Wire `Inter` (via `next/font/google` per `DESIGN.md`: *"Use Inter or the system sans for body copy, a closely tracked bold sans for headings, and tabular numerals for results"*) cleanly to `--type-sans`, refine `h1`/`h2`/`h3` fluid scales so the hero fits cleanly within a `1280×800` viewport without scrolling, and lift all stray literal colors into `:root` CSS tokens.
3. **Asymmetric Bento Grid architecture across key sections:**
   - **Services (`#services`):** Asymmetric 12-column Bento grid showcasing the 4 engineering capabilities with architectural surface contrast (`--brand`, `--secondary`, `--background`), `lucide-react` engineering icons, application pills, and ReactBits-style subtle spotlight/border hover feedback (avoiding redundant multi-MB unoptimized PNG loads).
   - **Featured 20 MT Cold Storage (`#projects`) & Sizing Tools (`#calculators`):** Elevated Bento showcase cards highlighting real architectural details of the 20 MT installation and interactive entry cards into the 3 engineering calculators (`Cold Storage`, `HVAC`, `Solar EPC`).
   - **Products (`#products`):** Fixed `BentoGrid` + `ProductGallery` proportions (`Solar-powered cold room` featured wide cell + balanced sibling cells, keyboard-accessible multi-image switcher, explicit aspect ratios for zero CLS).
   - **Company (`#about`):** Bento split pairing Unexgen's Maharashtra engineering scope with a crisp 2×2 Sectors Bento grid (`Agriculture & Horticulture`, `Food Processing`, `Pharma & Manufacturing`, `Commercial & Institutions`) using structured typography and icons rather than heavy unoptimized PNGs.
4. **Magic UI–style Marquee (`components/ui/marquee.tsx`):**
   - Reusable, GPU-composited (`translate3d`) horizontal/vertical marquee component modeled after Magic UI's `<Marquee>` (`pauseOnHover`, `reverse`, `vertical`, `--duration`, `--gap`).
   - Full accessibility compliance: pauses on hover and `:focus-within`, exposes a clean keyboard-accessible Pause/Play toggle where continuous motion exceeds 5s, and renders a static wrap/grid fallback under `prefers-reduced-motion: reduce` or without JS.
   - Applied to **Testimonials & Client Trust (`#testimonials`)** (dual-track marquee of real client testimonials + real client logos from `testimonials-section.tsx` and `clients-section.tsx`) and as a subtle **Engineering Capabilities / Sectors Strip** inside the **Contact Us (`#contact`)** Bento hub.
5. **Animated FAQ Bento Section (`#faq`):**
   - `76rem` asymmetric 2-column Bento layout: sticky left summary card (quick engineering context + direct `#contact` / WhatsApp prompt) + right-hand interactive accordion list of all 8 real FAQs with smooth `motion` / CSS grid-row height reveal, rotating `lucide-react` plus/chevron indicator, full keyboard navigation, no-JS readability, and preserved `FAQPage` JSON-LD schema.
6. **Professional Contact Us Bento Hub (`#contact`):**
   - Asymmetric Bento grid pairing structured engineering contact tiles (Direct WhatsApp dispatch, Sales Email, Chikalthana MIDC Chhatrapati Sambhajinagar headquarters, and a live capability marquee strip) with a crisp, well-spaced quote request form preserving URL query prefill (`?service=...&product=...#contact`) and WhatsApp message builder.

### Non-Goals
- Changing calculator physics/math in `lib/sizing.ts` or product validation rules in `lib/catalogue.ts`.
- Adding a backend database or email SMTP server (enquiries continue routing through the validated WhatsApp draft + `mailto:` flow in `lib/contact.ts`).
- Adding new routes or deleting existing `/services/[slug]` static pages.

### Anti-Goals (Must Never Happen)
- **Invented proof:** Zero fabricated metrics, fake client names, stock avatars, or invented testimonials (Hallmark Floor Gate 46a & `DESIGN.md`). Only real data already in the repository is used.
- **Layout jank or animation anti-patterns:** Never `transition: all`, never animate `width`, `height`, `top`, or `left`, never `100vw` causing horizontal scrollbars, and never hide content at `opacity: 0` when JavaScript is disabled or `prefers-reduced-motion: reduce` is active.
- **Card-inside-a-card clutter:** Each Bento cell is a single clean containment surface—never nested bordered cards inside bordered cards.
- **Breaking `DESIGN.md` locked components:** Keep Hero Parallax (photography only), Bento Grid (products), and Tracing Beam (cooling sequence) intact and upgraded in polish rather than replaced.

---

## 3. Locked System & Guardrails (`DESIGN.md` + Hallmark + gstack + UI/UX Pro Max)

| Constraint | Specification |
|---|---|
| **Color Tokens (`:root`)** | `--brand: #0B3048` (Midnight teal), `--background: #F2F0E9` (Soft pearl), `--primary: #B9F12F` (Neon lime). Derived surface tokens (`--surface-elevated`, `--surface-subtle`, `--surface-dark-elevated`, `--border`, `--shadow-color`) declared exclusively in `:root` — zero raw hex/rgba literals in active components reachable from `app/` or in `app/globals.css` rules below `:root`. |
| **Focus Rings** | Instant (`transition: none` on outline), `3px solid var(--brand)` on pearl surfaces and `3px solid var(--primary)` on `--brand` dark surfaces (`outline-offset: 3px`). |
| **Typography** | `Inter` via `next/font/google` (`--type-sans`), `1rem` (`16px`) base body at `1.6` line-height, reading measure `<= 65ch`. Tightly tracked bold sans headings (`letter-spacing: -0.035em` to `-0.042em`, `line-height: 1.06–1.12`, `text-wrap: balance`, `overflow-wrap: break-word; min-width: 0`). `font-variant-numeric: tabular-nums` on calculator outputs and numerical figures. |
| **Container & Spacing** | Single shared `.wrap`: `max-width: 76rem` (`1216px`), centered with fluid horizontal padding `clamp(1.25rem, 5vw, 4rem)`. `html, body { overflow-x: clip; }`. Spacing strictly on `4px` / `8px` increments (`--space-1: 0.25rem` through `--space-16: 6rem`). |
| **First-Load Fold (`1280×800`)** | Hero cold-storage headline, concise supporting sentence, primary `"Request a quote"` CTA, and `HeroParallax` photography wall all visible above the fold at `1280×800`. |
| **Icons** | Single icon library across all active components reachable from `app/`: `lucide-react` (decorative SVGs marked `aria-hidden="true"`). |
| **Motion & Reduced Motion** | Compositor-only (`transform`, `opacity`) via `motion/react` and CSS keyframes. `ReactBits`-inspired spotlight card (`radial-gradient` following pointer via CSS custom properties `--spot-x`, `--spot-y` on desktop pointer devices) and subtle viewport stagger (`AnimateIn` upgraded to progressive client motion that renders visible by default for SSR/no-JS). Full `@media (prefers-reduced-motion: reduce)` + `useReducedMotion()` support. |

---

## 4. Approaches Considered

### Scope Approaches (Decided with User)
1. **Option A — Full-Page Cohesive Elevation (Selected):** Upgrade all homepage sections (`Services`, `Featured Project`, `Products`, `Calculators`, `Cooling Technology`, `Testimonials + Clients`, `Company + Industries`, `FAQs`, `Contact Us`), sticky navbar/footer alignment, and `/services/[slug]` visual consistency alongside a global 4/8px spacing and typography pass.
   - *Why chosen:* Eliminates the visual cliff between sparse upper sections and rich animated lower sections.
2. **Option B — Bottom-Half Only (Rejected):** Leave upper sections as flat `border-top` lists and only upgrade Products, Testimonials, FAQs, and Contact. Rejected because the page would feel split between two different design eras.

### Technical Implementation Approaches (Builder Architecture)
1. **Approach 1 — Native `motion/react` + Custom Local Primitives (`marquee.tsx`, `bento-card.tsx`, `animate-in.tsx`) (Selected):**
   - Build Magic UI's `<Marquee>` (`components/ui/marquee.tsx`), ReactBits-inspired `<SpotlightCard>` / upgraded `<BentoGrid>` (`components/ui/bento-grid.tsx`), and smooth `<FaqAccordion>` directly using the already-installed `motion` v15, `@base-ui/react`, and Tailwind v4 CSS keyframes in `app/globals.css`.
   - *Pros:* Zero new npm runtime bloat, 100% control over `DESIGN.md` semantic color tokens (no hardcoded Tailwind `slate`/`zinc`/`white` literals from copy-pasted registry snippets), strict reduced-motion/keyboard pause compliance, and guaranteed Next.js 16 static export (`out/`) compatibility.
2. **Approach 2 — Installing `magicui` / `react-bits` CLI packages via `shadcn` CLI (Rejected):**
   - *Cons:* Pulls in hardcoded Tailwind utility classes (`dark:bg-black`, `border-neutral-200`, `transition-all`) that violate `DESIGN.md` and Hallmark token/motion rules, and adds network/registry churn when `motion` v15 is already installed.

---

## 5. Detailed Section & Component Design

### 5.1 Global Tokens, Typography & Spacing Rhythm (`app/layout.tsx`, `app/globals.css`)
- **Font setup:** Load `Inter` (`subsets: ['latin']`, `display: 'swap'`, `variable: '--font-inter'`) in `app/layout.tsx` and set `--type-sans: var(--font-inter), system-ui, sans-serif` in `:root`.
- **Fluid Type Scale (calibrated for 1280×800 fold & B2B clarity):**
  - `h1`: `clamp(2.5rem, 4.8vw, 4.25rem)`, `line-height: 1.05`, `letter-spacing: -0.04em`, `font-weight: 700`
  - `h2`: `clamp(1.875rem, 3.2vw, 2.875rem)`, `line-height: 1.1`, `letter-spacing: -0.035em`, `font-weight: 650`
  - `h3`: `clamp(1.2rem, 1.6vw, 1.4rem)`, `line-height: 1.25`, `letter-spacing: -0.025em`, `font-weight: 600`
  - Body `p`: `1rem` (`16px`), `line-height: 1.6`, `max-width: 65ch`
  - Section label: clean sentence-case label chip/line with teal/lime accent bar (`0.875rem`, `font-weight: 600`, subtle tracking `0.02em`)
- **Spacing Scale (`4px` / `8px` grid):**
  - Section vertical padding: `--section-py: clamp(4rem, 7vw, 6.5rem)` (`.section`), `--band-py: clamp(3.5rem, 6vw, 5.5rem)` (`.band`)
  - Section header to grid gap: `2.5rem` (`40px`) on desktop, `1.75rem` (`28px`) on mobile
  - Bento grid gap: `1.25rem` (`20px`) on desktop, `1rem` (`16px`) on mobile
  - Bento card internal padding: `1.5rem` (`24px`) standard, `2rem` (`32px`) featured cells
- **Overflow & Chrome Polish:**
  - `html, body { overflow-x: clip; }`
  - Clean `SiteHeader` / `resizable-navbar.tsx`: align header content to `.wrap` (`76rem`), remove rigid `minWidth: 800px` / `width: 40%` layout-thrashing animations in favor of a subtle scroll-elevated sticky bar (`backdrop-filter` + border/shadow transition via opacity/transform) that never overflows on `320px–1920px` viewports.

### 5.2 Hero (`components/hero.tsx`, `components/ui/hero-parallax.tsx`)
- Preserve cold-storage headline, concise description, `"Request a quote"` primary lime pill CTA, `"Explore services"` secondary link, and `HeroParallax` 2×2 project photo wall.
- Add crisp engineering proof strip below actions (real facts already in codebase: `Chikalthana MIDC, Maharashtra`, `Cold Storage · HVAC · TES · Solar EPC`, `End-to-end Design to AMC`) without pushing primary CTA or photo wall below `800px` height at `1280×800`.
- Switch `HeroParallax` `<img>` tags to Next.js `<Image>` (or explicit dimensions + `fetchPriority="high"` on the 20 MT Cold Storage lead photo) with crisp rounded frames and high-contrast captions.

### 5.3 Services Bento Grid (`#services` in `app/page.tsx`)
- Replace the 4-column plain `border-top` row with an asymmetric 12-column Bento Grid (`grid-template-columns: repeat(12, minmax(0, 1fr))`):
  - **Row 1:** `Green Cold Storage` spans 7 columns (featured `--brand` dark Bento card with neon-lime accent badge, engineering summary, and application pills: *Multi-commodity cold rooms*, *Ripening chambers*, *Blast freezers*); `Solar EPC` spans 5 columns (pearl elevated Bento card with application pills).
  - **Row 2:** `HVAC Solutions` spans 5 columns; `Thermal Energy Storage` spans 7 columns (`--secondary` surface Bento card with application pills and peak-load buffering callout).
- Each cell is a keyboard-focusable link card (`SpotlightCard`) with subtle pointer-tracked radial highlight (using `--primary` / `--brand` `color-mix` token) and crisp `ArrowUpRight` affordance. No extra multi-MB PNGs are added here, keeping photography below 1/3 of the page (Hallmark Gate 83) and protecting transfer size under Next.js static export (`images: { unoptimized: true }`).

### 5.4 Featured 20 MT Project & Sizing Calculators Bento (`#projects`, `#calculators` in `app/page.tsx`)
- **Featured Project (`#projects`):** Structured 12-column Bento showcase (7-column architectural photo frame `/images/greencoldstorage2.png` with `16:10` aspect ratio + 5-column engineering spec panel detailing solar generation, thermal storage buffering, and monitored refrigeration, plus direct link to `/services/green-cold-storage`).
- **Sizing Tools (`#calculators`):** Dark midnight-teal (`--brand`) Bento band with a header block and 3 interactive calculator launch cards (`Green Cold Storage calculator`, `HVAC Solutions calculator`, `Solar EPC calculator`), each displaying what it calculates (`m³ & kW refrigeration`, `kW cooling & TR`, `Panels & kWp DC`) and linking directly to `/services/[slug]#calculator`.

### 5.5 Product Catalogue Bento Grid (`components/ui/bento-grid.tsx`, `components/product-gallery.tsx`)
- Resolve the height conflict in `BentoGrid`: remove hardcoded `md:auto-rows-[18rem]` and `max-w-7xl`; align to `.wrap` (`76rem`) with a clean 12-column responsive Bento layout where `Solar-powered cold room` (3 photos) takes a prominent 6-column span and `Industrial HVAC system` + `Solar PV array` take 3 columns each on desktop (or 7 + 5 stacked/balanced 2-row Bento so every image and description has generous breathing room without clipping).
- Upgrade `ProductGallery` controls: crisp `44×44px` minimum hit targets, `tabular-nums` counter (`1 / 3`), smooth crossfade (`opacity` transition via `motion/react`), and prominent `"Enquire about product"` action.

### 5.6 Cooling Sequence (`#technology` & `components/ui/tracing-beam.tsx`)
- Keep Aceternity's `TracingBeam` for the 3-step cooling sequence (*Generate on site* → *Store thermal energy* → *Maintain the cold chain*).
- Replace hardcoded `'white'`, `border-neutral-300`, and `rgba(...)` literals in `tracing-beam.tsx` with `:root` tokens (`var(--background)`, `var(--border)`, `var(--primary)`, `var(--brand)`), and frame each of the 3 steps as clean numbered engineering cards with subtle scroll-in stagger.

### 5.7 Testimonials & Client Trust Marquee (`components/ui/marquee.tsx`, `components/testimonials-section.tsx`)
- Create `components/ui/marquee.tsx` following Magic UI's `<Marquee>` architecture:
  - Props: `className`, `reverse`, `pauseOnHover = true`, `vertical = false`, `repeat = 4`, `paused = false`, `children`.
  - Pure CSS `@keyframes marquee` (`translate3d(0,0,0)` → `translate3d(calc(-100% - var(--gap)),0,0)`) paused automatically on `:hover`, `:focus-within`, `[data-paused="true"]`, and `@media (prefers-reduced-motion: reduce)`.
- Upgrade `TestimonialsSection`:
  - Aligned header inside `.wrap` (`76rem`) with a clean accessible **Pause / Play** button (`min-height: 44px`, `aria-pressed`) in the section header so keyboard and assistive-tech users have explicit control.
  - **Row 1 (Client Perspectives Marquee):** Smooth horizontal marquee of structured testimonial cards (`ACG`, `Nath Foils Pvt. Ltd.`, `ICEEM College`, `Utkarsha Auto Parts Pvt. Ltd.`) featuring client logo badge, verified quote, organization name, and sector designation, with soft edge fade masks (`mask-image: linear-gradient(...)`).
  - **Row 2 (Partner & Industry Strip — Reverse Marquee):** Clean compact partner strip combining the 5 real client organizations from `clients-section.tsx` (`ACG`, `Nath Foils Pvt. Ltd.`, `ICEEM College`, `Utkarsha Auto Parts Pvt. Ltd.`, `Sachine Hospital`) with their sectors.
  - Under `prefers-reduced-motion: reduce`, renders a clean static 2-column responsive grid with no duplicated clones shown to screen readers (`aria-hidden="true"` on repeated marquee clones!).

### 5.8 Company & Industries Bento (`#about` in `app/page.tsx`)
- Upgrade `#about` from a sparse 2-column text block into a balanced 12-column Bento composition:
  - Left 6-column engineering overview card (Maharashtra EPC execution: system design, installation, commissioning, ongoing AMC, `teamMembers` conditional support preserved, and direct `"Discuss your project"` CTA).
  - Right 6-column 2×2 Industries Bento grid (`Agriculture & Horticulture`, `Food Processing`, `Pharma & Manufacturing`, `Commercial & Institutions`) built with crisp `lucide-react` icons, sector scope lines, and subtle surface elevation (avoiding 6.15 MB of unoptimized `industry-*.png` downloads on `/` while `images: { unoptimized: true }` is active).

### 5.9 Animated FAQ Bento Section (`components/faq-section.tsx`)
- Preserve `FAQPage` JSON-LD `<script type="application/ld+json">` verbatim for SEO.
- Align to `.wrap` (`76rem`) with a 12-column Bento split:
  - **Left (4 columns, sticky on desktop):** Summary Bento panel on `--brand` dark surface with headline, short guidance (*"Have specific load, subsidy, or site dimensions?"*), and direct `"Ask an engineer"` CTA to `#contact`.
  - **Right (8 columns):** Interactive FAQ list of all 8 questions. Uses native/accessible disclosure or `@base-ui/react/accordion` enhanced with smooth CSS `grid-template-rows: 0fr -> 1fr` + `opacity` transition (zero `height` layout thrashing, works with keyboard `Enter`/`Space`, `48px+` trigger height, clear `+`/`−` icon rotation). All answers remain in the DOM for SEO and no-JS readers.

### 5.10 Contact Us Bento Hub (`components/contact-section.tsx`)
- Align to `.wrap` (`76rem`) with a 12-column asymmetric Bento layout:
  - **Left Column Stack (5 columns):**
    1. **Direct Engineering Channels Bento Card (`--brand` midnight teal surface):** Instant WhatsApp chat link (`+91 82755 82562`), clickable `salesEmail`, and `Chikalthana MIDC, Naregaon, Chhatrapati Sambhajinagar, Maharashtra 431001` address with crisp `lucide-react` icons.
    2. **Compact Capability Marquee Tile:** Single-line slow Magic UI `<Marquee>` strip highlighting real execution scope (*20 MT Solar Cold Rooms · Rooftop & Ground Solar EPC · Thermal Energy Storage · Industrial HVAC · Government Subsidy Guidance · Annual Maintenance Contracts*)—giving the Contact section subtle kinetic polish while pausing on hover/reduced-motion.
  - **Right Column (7 columns):**
    - Elevated Pearl Bento Form Card with `24px–32px` padding, `8px`-aligned 2-column field grid (`Name`, `Company`, `Mobile`, `Email`, `City`, `Service`, `Project details`), constant `1px` input borders, instant `3px` teal focus rings, `46px` control heights, active `product` badge when prefilled via URL (`?service=...&product=...#contact`), and `"Continue in WhatsApp"` lime primary CTA + `role="status"` fallback link preserved intact.

### 5.11 Service Detail Pages & Calculators (`app/services/[slug]/page.tsx`, `components/calculator.tsx`)
- Bring `/services/[slug]` into full visual harmony with the homepage:
  - Hero photo & copy spacing matched to the updated `.hero-grid` scale.
  - `Applications` upgraded from bare `border-top` `<li>` items into clean Bento pills/cards aligned to `.wrap`.
  - `Calculator` card refined with crisp `24px–32px` internal spacing, `tabular-nums` output highlight badge, and clean `SizingPreview` framing while keeping every input, validation message, clipboard handler, and WhatsApp link 100% unchanged in behavior.
  - `Related products` grid aligned properly instead of constrained to a cramped `38rem` column when multiple items exist.

---

## 6. Builder Calls (Settled During Spec Review)

1. **Synchronizing `DESIGN.md` with the user-requested component palette:** Because `AGENTS.md` and `.cursor/rules/design.mdc` enforce checking changes against `DESIGN.md`, we will update `DESIGN.md` alongside the implementation to document the expanded Bento compositions, Magic UI `<Marquee>` (with pause-on-hover/focus and reduced-motion static fallback), and `motion` / ReactBits spotlight/accordion micro-interactions—while keeping all core brand tokens (`#0B3048`, `#F2F0E9`, `#B9F12F`), `76rem` container, 4–8px spacing, Hero Parallax, Product Bento Grid, Tracing Beam, and calculator rules intact.
2. **Protecting static-export payload (`next.config.mjs` has `output: 'export'`, `images: { unoptimized: true }`):** Because Next.js image optimization is disabled for static hosting, `#services` and `#about` Bento cards use architectural surface contrast, typography, and `lucide-react` icons rather than adding 6 unoptimized multi-MB PNGs (~10 MB) to `/`. Existing below-the-fold images use `loading="lazy"` and `decoding="async"`, while `next.config.mjs` and `public/images/*` filenames remain untouched for zero hosting/SEO regression.
3. **Preserving unreferenced legacy files (`delete: none`):** The 9 unimported legacy files in `components/` (`about-section.tsx`, `services-section.tsx`, etc.) and `components/ui/animated-testimonials.tsx` will not be deleted without explicit request; token, icon-library (`lucide-react`), and motion invariants are enforced across `app/globals.css` and every file reachable from `app/`.

---

## 7. What Is Left to the Builder

- Exact spring/easing constants within the `200ms–400ms` `cubic-bezier(0.22, 1, 0.36, 1)` range for scroll reveals and hover transitions.
- Exact CSS gradient mask stop percentages (`8%`–`12%`) on horizontal marquee edges.
- Minor responsive breakpoint refinements (`1024px`, `768px`, `480px`) so no Bento row ever leaves an awkward sliver or horizontal overflow from `320px` to `1920px`.
