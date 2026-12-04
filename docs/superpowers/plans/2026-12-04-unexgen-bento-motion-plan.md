# Unexgen Bento Grid, Marquee & Pixel-Perfect UI/UX Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Elevate Unexgen Technology's website (`/` and `/services/[slug]`) into a cohesive, pixel-perfect industrial engineering UI with asymmetric Bento grids, Magic UI–style marquees, `motion` / ReactBits micro-interactions, and a unified `76rem` / `4–8px` typography and spacing system.

**Architecture:** We extend the existing Next.js 16 static-export (`output: 'export'`) architecture in place using the already-installed `motion` v15, `lucide-react`, and Tailwind v4 CSS tokens in `app/globals.css`. Reusable primitives (`Marquee`, `SpotlightCard`, fixed `BentoGrid`, progressive `AnimateIn`) power upgraded homepage sections (`Services`, `Featured Project`, `Products`, `Calculators`, `Cooling Technology`, `Testimonials`, `Company`, `FAQs`, `Contact Us`) and `/services/[slug]` pages without adding external npm packages or multi-MB unoptimized image bloat.

**Tech Stack:** Next.js 16.2.6 (App Router, static export), React 19, TypeScript 5.7, Tailwind CSS v4, `motion/react` v15, `lucide-react`, Node native test runner (`node:test`).

**Spec:** `docs/superpowers/specs/2026-12-04-unexgen-bento-motion-design.md`

## Global Constraints

- Brand color tokens in `:root`: `--brand: #0b3048`, `--background: #f2f0e9`, `--primary: #b9f12f` — zero raw hex/rgba literals in active `app/`-reachable components or `app/globals.css` rules below `:root`.
- Single shared `.wrap` container (`max-width: 76rem`, fluid horizontal gutters `clamp(1.25rem, 5vw, 4rem)`), `html, body { overflow-x: clip; }` (never `100vw`), and `4px`/`8px` spacing increments.
- Typography: `Inter` via `next/font/google` wired to `--type-sans`, `1rem` (`16px`) body at `1.6` line-height, reading widths `<= 65ch`, `tabular-nums` on outputs/counters, and hero headline + CTA + project photography visible within `1280×800` without scrolling.
- Single icon library across all active `app/`-reachable files: `lucide-react` (decorative SVGs carry `aria-hidden="true"`).
- Motion & accessibility: never `transition: all`; never animate `width`, `height`, `top`, or `left`; instant `:focus-visible` outlines (`--brand` on pearl, `--primary` on dark); `<Marquee>` pauses on hover, `:focus-within`, and explicit Pause toggle, and renders a static non-duplicated layout under `prefers-reduced-motion: reduce`; all content remains visible with JavaScript disabled.
- Zero regressions on `lib/sizing.ts`, `lib/catalogue.ts`, `lib/contact.ts`, `next.config.mjs` (`output: 'export'`, `images: { unoptimized: true }`), `FAQPage` + `Organization` JSON-LD, and `?service=...&product=...#contact` WhatsApp quote routing. No legacy files deleted (`delete: none`).

## Review Focus

1. **Duplicate screen-reader announcements in `<Marquee>`:** Repeated marquee tracks (`repeat = 4`) will read every testimonial 4 times to assistive technology unless clones beyond index `0` carry `aria-hidden="true"` and interactive links/buttons inside clones have `tabIndex={-1}` — pinned in Task 2 & Task 4 tests.
2. **SSR / No-JS invisible content trap in `<AnimateIn>`:** Setting `initial={{ opacity: 0 }}` on `motion.div` renders `style="opacity:0"` in static `out/*.html`, leaving sections blank when JS fails or is disabled — `<AnimateIn>` must render visible on SSR and only animate subtle `y`/fade on client hydration or `@starting-style` — pinned in Task 2 & Task 5 build output tests.
3. **Contact URL prefill race / invalid query parameters (`/?service=unknown&product=Spoofed#contact`):** Malformed or mismatched `service`/`product` query params must fall back cleanly to `"Help me choose"` with empty `product` badge rather than throwing or injecting mismatched product names — pinned in Task 4 tests.
4. **Horizontal scrollbar regression on Windows viewports (`320px–1920px`):** `max-w-[calc(100vw-2rem)]` in `resizable-navbar.tsx` overflows when vertical scrollbars occupy layout width — replaced with `100%` container math and `overflow-x: clip` — pinned in Task 1 CSS contract test.
5. **Multi-image `ProductGallery` index wraparound & single-image hides:** Products with 1 image (`Industrial HVAC system`) must render zero gallery controls, while 2–3 image products wrap cleanly at `0` and `count - 1` with `44×44px` buttons — pinned in Task 3 tests.

---

### File Structure Map

- Modify: `DESIGN.md` — align documented component palette with Bento compositions, Magic UI Marquee, and Motion/ReactBits micro-interactions.
- Modify: `app/layout.tsx` — load `Inter` (`next/font/google`) and bind `--font-inter` cleanly to `<html>`.
- Modify: `app/globals.css` — semantic `:root` surface/shadow/spacing tokens, `overflow-x: clip`, harmonized fluid typography, `76rem` `.wrap`, 12-column Bento utilities, marquee `@keyframes`, FAQ accordion grid-row transition, and reduced-motion rules.
- Modify: `components/ui/resizable-navbar.tsx`, `components/site-header.tsx`, `components/site-footer.tsx`, `components/whatsapp-float.tsx` — `76rem` alignment, GPU-safe scroll header elevation, zero `100vw` / `transition-all` / raw rgba literals.
- Create: `components/ui/marquee.tsx` — Magic UI–style accessible `<Marquee>` primitive.
- Create: `components/ui/spotlight-card.tsx` — ReactBits-inspired pointer-tracked radial spotlight Bento surface.
- Modify: `components/ui/bento-grid.tsx`, `components/animate-in.tsx`, `components/ui/tracing-beam.tsx` — responsive 12-col Bento primitives, no-JS-safe progressive reveal, token-clean beam.
- Modify: `components/hero.tsx`, `components/ui/hero-parallax.tsx`, `components/product-gallery.tsx`, `app/page.tsx` — `1280×800` hero fit, Services Bento, Featured 20 MT Project Bento, Product Bento fixes, Calculators Bento band, Cooling Sequence cards, Company + Industries Bento.
- Modify: `components/testimonials-section.tsx`, `components/faq-section.tsx`, `components/contact-section.tsx` — Dual-row Marquee testimonials + pause control, 12-col Bento FAQ with smooth accordion + JSON-LD, 12-col Bento Contact hub + capability marquee + WhatsApp form.
- Modify: `app/services/[slug]/page.tsx`, `components/calculator.tsx` — harmonized service detail hero, Bento application cards, refined calculator layout, aligned related products.
- Create: `tests/ui-contracts.test.mjs` — automated CSS/token/accessibility/markup contract tests run via `node --test`.

---

### Task 1: Design System Tokens, Typography, 4/8px Spacing Scale & Chrome Alignment

**Files:**
- Modify: `DESIGN.md`
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`
- Modify: `components/ui/resizable-navbar.tsx`
- Modify: `components/site-header.tsx`
- Modify: `components/site-footer.tsx`
- Modify: `components/whatsapp-float.tsx`
- Create: `tests/ui-contracts.test.mjs`

**Interfaces:**
- Produces:
  - CSS custom properties in `:root`: `--brand`, `--background`, `--primary`, `--surface-elevated`, `--surface-subtle`, `--surface-dark-elevated`, `--border`, `--border-dark`, `--shadow-sm`, `--shadow-md`, `--spotlight-light`, `--spotlight-dark`, `--space-1`..`--space-16`, `--marquee-duration`, `--marquee-gap`
  - Layout classes in `app/globals.css`: `.wrap` (`max-width: 76rem`), `.bento-12` (`12`-column `minmax(0, 1fr)` grid), `.bento-card`, `.bento-card-dark`, `.bento-card-subtle`, `.section-head`, `.pill-tag`

- [ ] **Step 1: Write the failing token, overflow, and chrome contract test in `tests/ui-contracts.test.mjs`**

```javascript
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'

test('globals.css enforces overflow-x clip, semantic tokens, no transition:all, and marquee keyframes', () => {
  const css = fs.readFileSync('app/globals.css', 'utf8')
  const afterRoot = css.slice(css.indexOf('}', css.indexOf(':root')) + 1)
  assert.match(css, /overflow-x:\s*clip/)
  assert.match(css, /--surface-elevated:/)
  assert.match(css, /@keyframes\s+marquee-x/)
  assert.doesNotMatch(afterRoot, /#[0-9a-fA-F]{3,8}\b/)
  assert.doesNotMatch(css, /transition:\s*all\b/)
  assert.doesNotMatch(css, /100vw/)
})

test('layout.tsx loads Inter into --font-inter and chrome components avoid 100vw and transition-all', () => {
  const layout = fs.readFileSync('app/layout.tsx', 'utf8')
  const nav = fs.readFileSync('components/ui/resizable-navbar.tsx', 'utf8')
  const wa = fs.readFileSync('components/whatsapp-float.tsx', 'utf8')
  assert.match(layout, /Inter/)
  assert.doesNotMatch(nav, /100vw|minWidth:\s*['"]800px['"]|rgba\(/)
  assert.doesNotMatch(wa, /transition-all/)
})
```

- [ ] **Step 2: Run `node --test tests/ui-contracts.test.mjs` to verify it fails**

Run: `node --test tests/ui-contracts.test.mjs`
Expected: FAIL (`overflow-x: clip` missing, `#0002` in `globals.css`, `Geist` instead of `Inter` in `layout.tsx`, `100vw` in `resizable-navbar.tsx`).

- [ ] **Step 3: Update `DESIGN.md`, `app/layout.tsx`, `app/globals.css`, `resizable-navbar.tsx`, `site-header.tsx`, `site-footer.tsx`, and `whatsapp-float.tsx`**

- In `DESIGN.md`: preserve all color/token/container/calculator/accessibility rules and update `## Components` to document asymmetric Bento Grid sections, Magic UI `<Marquee>` (pausing on hover, focus, and reduced motion), and `motion` / ReactBits spotlight and FAQ accordion interactions alongside Hero Parallax and Tracing Beam.
- In `app/layout.tsx`: replace `Geist` with `Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' })` and apply `inter.variable` on `<html>`.
- In `app/globals.css`:
  - Wire `--type-sans: var(--font-inter), system-ui, sans-serif;` and declare derived surface/shadow/spotlight/spacing tokens in `:root` (replacing `#0002` with `var(--shadow-sm)`).
  - Add `html, body { overflow-x: clip; }`.
  - Calibrate headings (`h1`: `clamp(2.5rem, 4.8vw, 4.25rem)`, `h2`: `clamp(1.875rem, 3.2vw, 2.875rem)`, `h3`: `clamp(1.2rem, 1.6vw, 1.4rem)`, all with `overflow-wrap: break-word; min-width: 0`) and `.wrap` (`width: min(76rem, calc(100% - clamp(2.5rem, 8vw, 6rem)))`).
  - Add `.bento-12` (`grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 1.25rem;`), `.bento-card`, `.bento-card-dark`, `.bento-card-subtle`, `.pill-tag`, and `@keyframes marquee-x` / `@keyframes marquee-y` with `prefers-reduced-motion: reduce` overrides.
- In `components/ui/resizable-navbar.tsx` & `components/site-header.tsx`: align desktop and mobile headers cleanly inside `.wrap` (`max-w-[76rem]`), remove `minWidth: '800px'`, `width: '40%'`, `max-w-[calc(100vw-2rem)]`, and raw `rgba(...)` / `text-zinc-*` / `dark:bg-neutral-950` classes; animate scroll state using token-backed border/shadow and GPU-safe `backdropFilter` / `y: 0`.
- In `components/site-footer.tsx` & `components/whatsapp-float.tsx`: refine footer spacing/hierarchy on the `4/8px` grid and replace `transition-all` in `WhatsappFloat` with `transition-[transform,box-shadow]`.

- [ ] **Step 4: Run tests to verify Task 1 passes**

Run: `node --test tests/sizing.test.mjs tests/ui-contracts.test.mjs`
Expected: PASS (all subtests green).

---

### Task 2: Reusable UI Motion & Bento Primitives (`Marquee`, `SpotlightCard`, `BentoGrid`, `AnimateIn`, `TracingBeam`)

**Files:**
- Create: `components/ui/marquee.tsx`
- Create: `components/ui/spotlight-card.tsx`
- Modify: `components/ui/bento-grid.tsx`
- Modify: `components/animate-in.tsx`
- Modify: `components/ui/tracing-beam.tsx`
- Modify: `tests/ui-contracts.test.mjs`

**Interfaces:**
- Produces:
  - `Marquee({ className, reverse, pauseOnHover, vertical, repeat, paused, children }: MarqueeProps) -> JSX.Element` in `components/ui/marquee.tsx`
  - `SpotlightCard({ as, className, variant, href, children, ...rest }: SpotlightCardProps) -> JSX.Element` in `components/ui/spotlight-card.tsx` (`variant?: 'light' | 'subtle' | 'dark'`)
  - `BentoGrid({ className, children })` & `BentoGridItem({ className, title, description, header, icon })` in `components/ui/bento-grid.tsx`
  - `AnimateIn({ children, className, as, delay, style })` in `components/animate-in.tsx`

- [ ] **Step 1: Add failing primitive contract tests in `tests/ui-contracts.test.mjs`**

```javascript
test('Marquee marks repeated clones aria-hidden, supports pause state, and SpotlightCard/TracingBeam use semantic tokens', () => {
  const marquee = fs.readFileSync('components/ui/marquee.tsx', 'utf8')
  const spotlight = fs.readFileSync('components/ui/spotlight-card.tsx', 'utf8')
  const beam = fs.readFileSync('components/ui/tracing-beam.tsx', 'utf8')
  const animateIn = fs.readFileSync('components/animate-in.tsx', 'utf8')
  assert.match(marquee, /aria-hidden=\{i\s*>\s*0/)
  assert.match(marquee, /data-paused/)
  assert.match(spotlight, /--spot-x/)
  assert.doesNotMatch(beam, /bg-white|border-neutral-300|rgba\(/)
  assert.doesNotMatch(animateIn, /initial=\{\{\s*opacity:\s*0/)
})
```

- [ ] **Step 2: Run `node --test tests/ui-contracts.test.mjs` to verify failure**

Run: `node --test tests/ui-contracts.test.mjs`
Expected: FAIL (`ENOENT: no such file or directory, open 'components/ui/marquee.tsx'`).

- [ ] **Step 3: Implement `marquee.tsx`, `spotlight-card.tsx`, and update `bento-grid.tsx`, `animate-in.tsx`, and `tracing-beam.tsx`**

- `components/ui/marquee.tsx`: Render outer container with `data-paused={paused ? 'true' : undefined}` and CSS mask fade; render `repeat` (`default = 4`) flex tracks driven by `animate-marquee-x` / `animate-marquee-y`, setting `aria-hidden={i > 0 || undefined}` and `inert={i > 0 ? true : undefined}` on clone tracks `i > 0` so keyboard Tab and screen readers only traverse the primary track once! Pause animation on `:hover` (when `pauseOnHover`), `:focus-within`, `[data-paused="true"]`, and `@media (prefers-reduced-motion: reduce)` (where clones `i > 0` hide cleanly via `motion-reduce:hidden` and track `0` wraps into a static grid/flex layout).
- `components/ui/spotlight-card.tsx`: `'use client'` wrapper supporting `href` (`<a>`) or `<article>`/`<div>`, updating `--spot-x` and `--spot-y` via `onPointerMove` on fine pointers (`e.pointerType === 'mouse'`) and rendering a radial spotlight overlay (`pointer-events-none opacity-0 group-hover/spot:opacity-100 transition-opacity duration-300 motion-reduce:hidden`) using `var(--spotlight-light)` or `var(--spotlight-dark)`.
- `components/ui/bento-grid.tsx`: Remove `max-w-7xl` and `md:auto-rows-[18rem]` clipping; use `grid grid-cols-1 gap-5 md:grid-cols-12` so items cleanly span columns (`md:col-span-6`, `md:col-span-3`, etc.) inside `.wrap`.
- `components/animate-in.tsx`: Keep SSR markup 100% visible (`opacity: 1`, never `initial={{ opacity: 0 }}`); apply subtle CSS `@starting-style` / progressive `motion` viewport transform (`y`) skipped under `useReducedMotion()`.
- `components/ui/tracing-beam.tsx`: Replace `'white'`, `border-neutral-300`, `bg-white`, and `rgba(0, 0, 0, 0.24)` with `var(--background)`, `var(--border)`, and `var(--shadow-sm)`.

- [ ] **Step 4: Run tests to verify Task 2 passes**

Run: `node --test tests/sizing.test.mjs tests/ui-contracts.test.mjs`
Expected: PASS.

---

### Task 3: Hero, Services, Featured 20 MT Project, Products, Calculators & Company Bento Sections

**Files:**
- Modify: `components/hero.tsx`
- Modify: `components/ui/hero-parallax.tsx`
- Modify: `components/product-gallery.tsx`
- Modify: `app/page.tsx`
- Modify: `tests/ui-contracts.test.mjs`

**Interfaces:**
- Consumes: `SpotlightCard`, `BentoGrid`, `BentoGridItem`, `AnimateIn`, `TracingBeam`, `services`, `products`, `servicePath`, `quotePath`, `teamMembers`
- Produces: Updated `Hero`, `HeroParallax`, `ProductGallery`, and upper/mid sections of `HomePage` (`#services`, `#projects`, `#products`, `#calculators`, `#technology`, `#about`)

- [ ] **Step 1: Add failing section & gallery contract tests in `tests/ui-contracts.test.mjs`**

```javascript
test('Hero, ProductGallery, and HomePage upper sections preserve IDs, Bento structure, and single-icon library', () => {
  const page = fs.readFileSync('app/page.tsx', 'utf8')
  const hero = fs.readFileSync('components/hero.tsx', 'utf8')
  const gallery = fs.readFileSync('components/product-gallery.tsx', 'utf8')
  for (const id of ['services', 'projects', 'products', 'calculators', 'technology', 'sustainability', 'about', 'team', 'industries']) {
    assert.match(page, new RegExp(`id=["']${id}["']`))
  }
  assert.match(page, /SpotlightCard/)
  assert.match(hero, /Request a quote/)
  assert.match(gallery, /count\s*>\s*1/)
  assert.match(gallery, /tabular-nums/)
})
```

- [ ] **Step 2: Run `node --test tests/ui-contracts.test.mjs` to verify failure**

Run: `node --test tests/ui-contracts.test.mjs`
Expected: FAIL (`SpotlightCard` not yet used in `app/page.tsx`, `tabular-nums` not on `ProductGallery` counter).

- [ ] **Step 3: Upgrade `hero.tsx`, `hero-parallax.tsx`, `product-gallery.tsx`, and `app/page.tsx`**

- `components/hero.tsx` & `components/ui/hero-parallax.tsx`: Tighten `.hero-grid` vertical padding so headline, supporting sentence, `"Request a quote"` / `"Explore services"` actions, engineering proof chips (`Chikalthana MIDC, Maharashtra`, `End-to-end EPC & AMC`), and the 2×2 `HeroParallax` photography wall all sit cleanly within `1280×800`. Add `fetchPriority="high"` on the first cold-storage image (`i === 0 && rowIndex === 0`) and `loading="lazy"` on secondary cards.
- `app/page.tsx`:
  - `#services`: 12-column asymmetric Bento grid (`Green Cold Storage` `md:col-span-7` dark `--brand` featured `SpotlightCard` with application pills; `Solar EPC` `md:col-span-5` elevated pearl `SpotlightCard`; `HVAC Solutions` `md:col-span-5` elevated pearl `SpotlightCard`; `Thermal Energy Storage` `md:col-span-7` `--secondary` `SpotlightCard` with application pills).
  - `#projects`: 12-column Featured Project Bento (`md:col-span-7` framed `/images/greencoldstorage2.png` with `loading="lazy"` + `md:col-span-5` engineering breakdown card for the 20 MT Green Cold Storage installation + link to `/services/green-cold-storage`).
  - `#products`: `BentoGrid` inside `.wrap` where `Solar-powered cold room` spans `md:col-span-6` and `Industrial HVAC system` + `Solar PV array` span `md:col-span-3` each on `lg:` (`md:col-span-6` on tablet) with balanced photo heights (`240px`) and flex-grow copy footers so enquiry links align along the bottom baseline.
  - `#calculators`: Midnight-teal (`--brand`) Bento band with 3 `SpotlightCard` (`variant="dark"`) launch tiles showing calculator name, computed engineering outputs (`Internal m³ & kW refrigeration`, `kW cooling & TR`, `Panel count & kWp DC`), and direct link to `servicePath(s) + '#calculator'`.
  - `#technology`: Split layout with sticky left header (`#sustainability` anchor preserved) and `TracingBeam` wrapping 3 numbered Bento step cards (`01 Generate on site`, `02 Store thermal energy`, `03 Maintain the cold chain`).
  - `#about`: 12-column Bento split (`md:col-span-5` Maharashtra EPC company card preserving `#team`, `teamMembers` `AnimatedTooltip` block, and `#contact` link + `md:col-span-7` `#industries` 2×2 Bento grid for *Agriculture & Horticulture*, *Food Processing*, *Manufacturing & Pharma*, and *Commercial & Institutions* with `lucide-react` icons).
- `components/product-gallery.tsx`: Add `tabular-nums` to `{index + 1} / {count}`, keep `count > 1` guard, `44×44px` buttons, `lucide-react` icons, and bottom-aligned `"Enquire about product"` action.

- [ ] **Step 4: Run tests to verify Task 3 passes**

Run: `node --test tests/sizing.test.mjs tests/ui-contracts.test.mjs`
Expected: PASS.

---

### Task 4: Testimonials Marquee, Animated FAQ Bento & Contact Us Bento Hub

**Files:**
- Modify: `components/testimonials-section.tsx`
- Modify: `components/faq-section.tsx`
- Modify: `components/contact-section.tsx`
- Modify: `tests/ui-contracts.test.mjs`

**Interfaces:**
- Consumes: `Marquee`, `SpotlightCard`, `services`, `products`, `salesEmail`, `salesNumber`, `whatsapp`
- Produces:
  - `TestimonialsSection()` in `components/testimonials-section.tsx`
  - `FaqSection()` in `components/faq-section.tsx`
  - `ContactSection()` in `components/contact-section.tsx` (plus exported pure helper `resolvePrefill(search: string)` for unit-testing URL query validation!)

- [ ] **Step 1: Add failing tests for Testimonials Marquee, FAQ JSON-LD + Bento, and Contact prefill validation in `tests/ui-contracts.test.mjs`**

```javascript
import { resolvePrefill } from '../components/contact-section.tsx'

test('resolvePrefill validates service and product pairs and rejects mismatched or unknown queries', () => {
  assert.deepEqual(
    resolvePrefill('?service=green-cold-storage&product=Solar-powered+cold+room'),
    { service: 'green-cold-storage', product: 'Solar-powered cold room' },
  )
  assert.deepEqual(
    resolvePrefill('?service=solar-epc&product=Solar-powered+cold+room'),
    { service: 'solar-epc', product: '' },
  )
  assert.deepEqual(
    resolvePrefill('?service=invalid&product=Anything'),
    { service: '', product: '' },
  )
})

test('Testimonials, FAQ, and Contact use shared .wrap container, Marquee, pause control, and FAQPage JSON-LD', () => {
  const testi = fs.readFileSync('components/testimonials-section.tsx', 'utf8')
  const faq = fs.readFileSync('components/faq-section.tsx', 'utf8')
  const contact = fs.readFileSync('components/contact-section.tsx', 'utf8')
  assert.match(testi, /Marquee/)
  assert.match(testi, /aria-pressed/)
  assert.doesNotMatch(testi, /@tabler\/icons-react/)
  assert.match(faq, /FAQPage/)
  assert.match(faq, /className=["'][^"']*\bwrap\b/)
  assert.match(contact, /Marquee/)
  assert.match(contact, /Continue in WhatsApp/)
})
```

- [ ] **Step 2: Run `node --test tests/ui-contracts.test.mjs` to verify failure**

Run: `node --test tests/ui-contracts.test.mjs`
Expected: FAIL (`resolvePrefill` is not exported from `components/contact-section.tsx`).

- [ ] **Step 3: Implement `testimonials-section.tsx`, `faq-section.tsx`, and `contact-section.tsx`**

- `components/testimonials-section.tsx`:
  - Convert to `'use client'` using `Marquee` + `useState(false)` for `paused`.
  - Section header inside `.wrap` (`id="testimonials"`): left-aligned title (`What clients say`) + right-aligned `44px` accessible `Pause / Play` button (`aria-pressed={paused}`, `Pause` / `Play` icons from `lucide-react`).
  - Row 1 `<Marquee paused={paused} pauseOnHover>`: structured Bento review cards for all 4 verified client testimonials (`ACG`, `Nath Foils Pvt. Ltd.`, `ICEEM College`, `Utkarsha Auto Parts Pvt. Ltd.`) with `next/image` logo frame (`width={120} height={48} loading="lazy"`), quote, client name, and sector designation.
  - Row 2 `<Marquee reverse paused={paused} pauseOnHover>`: compact client & sector trust badges for all 5 real partner organizations (`ACG`, `Nath Foils Pvt. Ltd.`, `ICEEM College`, `Utkarsha Auto Parts Pvt. Ltd.`, `Sachine Hospital` with monogram fallback using semantic `--primary`/`--brand` tokens).
- `components/faq-section.tsx`:
  - Keep `FAQPage` `jsonLd` `<script type="application/ld+json">` intact.
  - Use `id="faq"` and `.wrap` (`76rem`) 12-column Bento layout:
    - Left (`md:col-span-4`): sticky midnight-teal (`--brand`) Bento card with heading, engineering support note, and `"Request a quote"` CTA (`href="#contact"`).
    - Right (`md:col-span-8`): accessible accordion list of all 8 FAQs (`'use client'` sub-list or state with first item open by default, native `<button aria-expanded aria-controls>` triggers with `min-height: 52px`, `Plus`/`Minus` icon rotation, and CSS `grid-template-rows: 0fr -> 1fr` + `opacity` panel reveal so all 8 answers remain in SSR HTML for no-JS/SEO and never animate `height`).
- `components/contact-section.tsx`:
  - Export pure function `resolvePrefill(search: string): { service: string; product: string }` validating against `services` and `products`, and call it inside `useEffect` (`sync`).
  - Use `id="contact"` and `.wrap` (`76rem`) 12-column asymmetric Bento layout:
    - Left stack (`md:col-span-5`): (1) Midnight-teal (`--brand`) direct engineering contact card with WhatsApp (`+91 82755 82562`), `salesEmail`, and Chikalthana MIDC Chhatrapati Sambhajinagar headquarters (`MessageSquare`, `Mail`, `MapPin` from `lucide-react`); (2) Compact capability `<Marquee pauseOnHover>` tile cycling real Unexgen deliverables (*20 MT Solar Cold Storage · Industrial HVAC · Thermal Energy Storage · Rooftop & Ground Solar EPC · Subsidy Assistance · Annual Maintenance*).
    - Right (`md:col-span-7`): Elevated pearl Bento form card preserving all existing field `name` attributes (`Name`, `Company`, `Mobile`, `Email`, `City`, `Service`, `Requirement`), active `product` pill badge with clear button, `"Continue in WhatsApp"` CTA, and `role="status"` fallback link.

- [ ] **Step 4: Run tests to verify Task 4 passes**

Run: `node --test tests/sizing.test.mjs tests/ui-contracts.test.mjs`
Expected: PASS.

---

### Task 5: Service Detail Pages, Calculator Polish & End-to-End Static Build Verification

**Files:**
- Modify: `app/services/[slug]/page.tsx`
- Modify: `components/calculator.tsx`
- Modify: `tests/ui-contracts.test.mjs`

**Interfaces:**
- Consumes: `SpotlightCard`, `ProductGallery`, `Calculator`, `SizingPreview`, `services`, `products`, `quotePath`, `servicePath`
- Produces: Harmonized `/services/[slug]` pages and verified static export in `out/`

- [ ] **Step 1: Add static build & active-file cleanliness verification test in `tests/ui-contracts.test.mjs`**

```javascript
test('Active files reachable from app/ use only lucide-react icons and contain no raw hex colors', () => {
  const activeFiles = [
    'app/page.tsx',
    'app/layout.tsx',
    'app/services/[slug]/page.tsx',
    'components/site-header.tsx',
    'components/site-footer.tsx',
    'components/whatsapp-float.tsx',
    'components/hero.tsx',
    'components/product-gallery.tsx',
    'components/testimonials-section.tsx',
    'components/faq-section.tsx',
    'components/contact-section.tsx',
    'components/calculator.tsx',
    'components/sizing-preview.tsx',
    'components/animate-in.tsx',
    'components/ui/bento-grid.tsx',
    'components/ui/hero-parallax.tsx',
    'components/ui/marquee.tsx',
    'components/ui/resizable-navbar.tsx',
    'components/ui/spotlight-card.tsx',
    'components/ui/tracing-beam.tsx',
  ]
  for (const file of activeFiles) {
    const src = fs.readFileSync(file, 'utf8')
    assert.doesNotMatch(src, /@tabler\/icons-react/, `${file} must not import @tabler/icons-react`)
    if (file !== 'app/layout.tsx') {
      assert.doesNotMatch(src, /#[0-9a-fA-F]{3,8}\b/, `${file} must use CSS tokens instead of hex literals`)
    }
  }
})
```

- [ ] **Step 2: Harmonize `app/services/[slug]/page.tsx` and `components/calculator.tsx`**

- `app/services/[slug]/page.tsx`:
  - Upgrade `Applications` section into a crisp 3-column Bento card row inside `.wrap` (replacing bare `border-top` `<li>` items), keeping the `"View the 20 MT cold storage project"` link for cold storage / TES.
  - Align `Related products` grid cleanly on `.bento-12` (`md:col-span-6`) so product cards match homepage proportions.
  - Replace Unicode arrows glued to link text with clean `lucide-react` icons (`ArrowLeft`, `ArrowUpRight`, `ArrowDown`) matching `Hero`.
- `components/calculator.tsx`:
  - Frame the `.calc` 2-column Bento container with `24px–32px` padding, elevated pearl surface, crisp field spacing, and a highlighted `--secondary` engineering result banner around `<output aria-live="polite">` (`tabular-nums`), keeping all inputs, validation error `<p role="status">`, clipboard copy fallback, and WhatsApp link identical in behavior.

- [ ] **Step 3: Run unit & UI contract tests, TypeScript check, and production static build**

Run: `node --test tests/sizing.test.mjs tests/ui-contracts.test.mjs; npx tsc --noEmit; pnpm build`
Expected:
- All tests in `sizing.test.mjs` and `ui-contracts.test.mjs` PASS.
- `tsc --noEmit` exits `0` with zero errors.
- `pnpm build` generates static HTML in `out/index.html` and `out/services/*.html` with zero errors, and `out/index.html` contains visible SSR text (no `opacity:0` hidden content trap) plus valid `Organization` and `FAQPage` JSON-LD scripts.
