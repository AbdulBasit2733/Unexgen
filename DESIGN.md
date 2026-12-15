# Unexgen website design

Use the supplied Stitch design system as the visual source of truth for Unexgen's website. Keep the existing Unexgen identity, English content, Indian-market details, routes, engineering claims, and enquiry workflows. Do not use the unrelated Réno Énergie brand or Quebec-specific French copy.

## Identity and color

Build around Unexgen's industrial engineering, solar EPC, HVAC, thermal energy storage, and green cold-storage work. Use the photographs in `public/images` and verify attribution before identifying people or installations. Use these semantic color tokens from `app/globals.css`:

| Token                  | Value     | Usage                                                                       |
| ---------------------- | --------- | --------------------------------------------------------------------------- |
| `--primary`            | `#102A43` | Deep navy for brand headings, structural accents, and primary navigation |
| `--on-primary`         | `#FAFAF7` | Text and icons on deep navy                                              |
| `--deep-pine`          | `#0B1F30` | High-contrast process surfaces and footer                                   |
| `--on-deep-pine`       | `#FAFAF7` | Text and icons on dark navy                                                 |
| `--dark-slate`         | `#102A43` | Deep neutral surface and text on amber                                       |
| `--on-dark-slate`      | `#FAFAF7` | Text on dark slate                                                          |
| `--lime-accent`        | `#F4B942` | Primary actions and key value highlights; pair with dark slate text         |
| `--on-lime-accent`     | `#102A43` | Text and icons on amber                                                      |
| `--surface`            | `#FAFAF7` | Main reading surface and photography ground                                 |
| `--on-surface`         | `#243442` | Text on the main surface                                                    |
| `--sage-surface`       | `#EEF2F3` | Soft full-width section bands                                               |
| `--on-sage-surface`    | `#102A43` | Text and icons on sage                                                      |
| `--mint-surface`       | `#DAE4E9` | Secondary highlights and containers                                         |
| `--on-mint-surface`    | `#102A43` | Text and icons on mint                                                      |
| `--neutral-card`       | `#F1F1ED` | Neutral card surface                                                        |
| `--on-neutral-card`    | `#102A43` | Text on neutral cards                                                       |
| `--surface-variant`    | `#DCE5E9` | Quiet interactive and section surface                                       |
| `--on-surface-variant` | `#475C6A` | Secondary text and icons                                                    |
| `--outline`            | `#788C98` | Accessible outlines where needed                                            |
| `--outline-variant`    | `#D5DFE3` | Hairline borders on inputs and outlined controls                            |

Use semantic tokens, not repeated literal colors. Apply the 60–30–10 rule as a visual guideline across the homepage: light neutral surfaces dominate, navy provides secondary structure and selected dark sections, and amber is reserved for small accents, active states, and primary actions. Photography is not counted as a palette surface; do not force exact pixel percentages. Keep text contrast accessible, with amber actions using dark slate text. Use visible focus rings with sufficient contrast on both light and dark surfaces.

## Typography

Use Poppins throughout the hierarchy. Preserve the supplied type scale (font size / line height / weight / tracking):

| Style           | Desktop                 | Mobile                  |
| --------------- | ----------------------- | ----------------------- |
| Display large   | 72 / 78px, 600, -1.5px  | 32 / 38px, 600, -0.5px  |
| Display medium  | 44 / 52px, 600, -0.75px | 30 / 36px, 600, -0.4px  |
| Headline large  | 38 / 46px, 600, -0.5px  | 28 / 34px, 600, -0.25px |
| Headline medium | 32 / 40px, 500, -0.3px  | —                       |
| Headline small  | 24 / 32px, 500, -0.2px  | —                       |
| Title large     | 20 / 28px, 500, 0       | —                       |
| Body large      | 18 / 28px, 400, 0       | —                       |
| Body medium     | 16 / 24px, 400, 0       | —                       |
| Body small      | 14 / 20px, 400, 0       | —                       |
| Label large     | 15 / 20px, 500, 0       | —                       |
| Label medium    | 13 / 18px, 500, 0.1px   | —                       |

Use tabular numerals for calculated results.

Write in direct, reassuring, accountable English for Unexgen's Indian industrial audience. Use sentence case for headings, navigation, and action labels. Keep action labels specific and verb-led. Open sections directly with plain sentence-case headings, hairline rules, `<dl>` specifications, or surface-band transitions rather than tracked-uppercase eyebrows.

## Layout and spacing

Use a fluid full-width container capped at `1440px` (`w-full max-w-[1440px] mx-auto`). Use full-bleed section bands in the defined surface palette. On mobile, collapse multicolumn layouts to a single column with `20–24px` horizontal gutters. Follow the 4/8px spacing rhythm: 4, 8, 16, 24, and 32px component gutters; 64px standard section spacing; 96px large section spacing; 32px desktop page margin.

## Surfaces, shapes, and motion

Create hierarchy through tonal surface contrast, hairline rules, and varied section compositions (editorial rows, `<dl>` specification lists, and asymmetric splits) rather than heavy shadows or repetitive uniform card grids. Use neutral, navy, and cool grey-blue surfaces with amber accents and subtle `#D5DFE3` hairlines for inputs, row dividers, and outlined pill controls.

**Corner radius cap (`max-lg`)**: Enforce `lg` (`12px`) as the maximum corner radius for cards, panels, dialogs, dropdowns, and media frames (`6px` `sm` for small controls and inputs, `8px` `md` for compact surfaces, `12px` `lg` maximum for feature cards, process surfaces, and modals; never use `xl` or `2xl` radii). Retain pill/circle shapes (`rounded-full`) for primary pill buttons, tabs, and circular floating controls.

Keep interaction transitions understated: 150ms ease-out state changes and 250ms surface entrances using `cubic-bezier(0.2, 0, 0, 1)`. The homepage may use multiple purposeful section reveals, one scroll-pinned 1–2–3 commitment sequence, a continuous client-logo marquee, and a synchronized image and text hero slideshow. Use opacity and transform for scroll choreography; avoid bounce and layout-shifting animation. Scroll-pinned content must release cleanly into the next section and remain understandable in normal document flow on narrow screens. Respect `prefers-reduced-motion`: disable autoplay and scroll-linked movement and provide readable static content. Pause the logo marquee on hover and keyboard focus. Keep content usable when JavaScript or WebGL is unavailable.

## Components and behavior

Prioritize Tailwind utilities for homepage and navigation layout, spacing, responsive styling and simple state transitions. React components own tabs, accordions, navigation disclosure, gallery selection and form feedback; avoid generic page-level DOM class mutation. Preserve shared tokens, resets, focus/selection foundations, scroll offsets and specialized animation CSS. Desktop navigation disclosures open on fine-pointer hover with a short delayed close and retain click, touch and keyboard access. Each nested destination includes a brief description. Projects are a separate data collection with nonempty image arrays and accessible native image dialogs; label illustrative material honestly.

Implement components as local React and Tailwind CSS using the design tokens. Do not require shadcn or Aceternity UI, Magic UI, or registry-generated components. Reuse local components where they serve existing routes, but keep new and updated UI aligned with this system.

The homepage hero uses full-bleed solar imagery beneath a light neutral overlay, centered navy text, a compact service label, a subtle blueprint grid, and a three-column service summary. It uses four synchronized image and text slides with smooth transitions, a brief typewriter headline reveal, a pause control, and manual selectors. Show static content without JavaScript or under reduced motion, pause autoplay offscreen and when the page is hidden, and label illustrative imagery.

Keep the homepage hero, primary enquiry action, and relevant engineering photograph prominent on first load. Preserve responsive navigation, tabs, accessible accordions, galleries, forms, and engineering calculators. Use descriptive image alternatives. Render the brand logo (`public/logo-white-bg.png`) using CSS `brightness-0` so the mark remains crisp black on light surfaces, and place it inside a compact `#FAFAF7` `rounded-lg` badge on dark surfaces. Contact and product enquiries must use the shared company contact configuration; calculations, displayed results, and enquiry drafts must share validated input values and explicit units.

Keep the primary header to five top-level navigation destinations; group additional section anchors into labeled dropdowns and keep the consultation CTA separate. Use native hash links with smooth scrolling and preserve the sticky-header scroll offset. Reduce scroll and dropdown movement for `prefers-reduced-motion` while keeping all destinations usable.

Use only supplied and verified names, roles, and portraits for team profiles. When a portrait is not available, show a clearly labeled initials placeholder instead of an invented photograph.

## Review

Engineering calculator results and model geometry must share validated inputs and typed numeric results. Keep empirical coefficients and missing design inputs explicit; show unavailable values when inputs cannot establish a capacity or quantity. Model dimensions use one uniform display scale. PV module count and bounds must match the roof-fit result. Only render a water TES tank when its internal dimensions and usable temperature difference are entered. Refer to `docs/engineering-sizing-audit.md` for formulas, assumptions, corrections and remaining engineering limitations.

Review desktop and narrow mobile layouts, keyboard access and visible focus, reduced motion, and text zoom. Check reading order and critical content without JavaScript. Exercise navigation, tabs, galleries, accordions, forms, enquiry journeys, calculator inputs, invalid values, and recovery. Verify the commitments sequence, marquee pause/static behavior, team profile placeholders, and static hero image. Keep static-export routes and behavior working.
