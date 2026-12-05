# Unexgen website design

Use the supplied Stitch design system as the visual source of truth for Unexgen's website. Keep the existing Unexgen identity, English content, Indian-market details, routes, engineering claims, and enquiry workflows. Do not use the unrelated Réno Énergie brand or Quebec-specific French copy.

## Identity and color

Build around Unexgen's industrial engineering, solar EPC, HVAC, thermal energy storage, and green cold-storage work. Use the photographs in `public/images` and verify attribution before identifying people or installations. Use these semantic color tokens from `app/globals.css`:

| Token                  | Value     | Usage                                                                       |
| ---------------------- | --------- | --------------------------------------------------------------------------- |
| `--primary`            | `#115740` | Forest green for brand headings, structural accents, and primary navigation |
| `--on-primary`         | `#FDFDFD` | Text and icons on forest green                                              |
| `--deep-pine`          | `#072E29` | High-contrast process surfaces and footer                                   |
| `--on-deep-pine`       | `#FDFDFD` | Text and icons on deep pine                                                 |
| `--dark-slate`         | `#132529` | Deep neutral surface and text on lime                                       |
| `--on-dark-slate`      | `#FDFDFD` | Text on dark slate                                                          |
| `--lime-accent`        | `#D3FC9C` | Primary actions and key value highlights; pair with dark slate text         |
| `--on-lime-accent`     | `#132529` | Text and icons on lime                                                      |
| `--surface`            | `#FDFDFD` | Main reading surface and photography ground                                 |
| `--on-surface`         | `#333333` | Text on the main surface                                                    |
| `--sage-surface`       | `#EAF4EC` | Soft full-width section bands                                               |
| `--on-sage-surface`    | `#115740` | Text and icons on sage                                                      |
| `--mint-surface`       | `#CAEDE1` | Secondary highlights and containers                                         |
| `--on-mint-surface`    | `#132529` | Text and icons on mint                                                      |
| `--neutral-card`       | `#F2F2F2` | Neutral card surface                                                        |
| `--on-neutral-card`    | `#132529` | Text on neutral cards                                                       |
| `--surface-variant`    | `#D8E6DB` | Quiet interactive and section surface                                       |
| `--on-surface-variant` | `#425B58` | Secondary text and icons                                                    |
| `--outline`            | `#89938D` | Accessible outlines where needed                                            |
| `--outline-variant`    | `#DBE5DE` | Hairline borders on inputs and outlined controls                            |

Use semantic tokens, not repeated literal colors. Keep text contrast accessible, with lime actions using dark slate text. Use visible focus rings with sufficient contrast on both light and dark surfaces.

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

Write in direct, reassuring, accountable English for Unexgen's Indian industrial audience. Use sentence case for headings, navigation, and action labels. Keep action labels specific and verb-led.

## Layout and spacing

Use a centered fixed-max-width container of `1280px`. Use full-bleed section bands in the defined surface palette. On mobile, collapse multicolumn layouts to a single column with `20–24px` horizontal gutters. Follow the 4/8px spacing rhythm: 4, 8, 16, 24, and 32px component gutters; 64px standard section spacing; 96px large section spacing; 32px desktop page margin.

## Surfaces, shapes, and motion

Create hierarchy through tonal surface contrast, not heavy shadows. Use the four-tone card palette (`#F2F2F2`, `#072E29`, `#CAEDE1`, `#D3FC9C`) and subtle `#DBE5DE` hairlines primarily for inputs and outlined pill controls. Use 16px and 24px radii for feature cards and process surfaces, 12px default, 6px small controls, and pill shapes for buttons, tabs, and navigation actions.

Keep interaction transitions understated: 150ms ease-out state changes and 250ms surface entrances using `cubic-bezier(0.2, 0, 0, 1)`. The homepage may use multiple purposeful section reveals, one scroll-pinned 1–2–3 commitment sequence, a continuous client-logo marquee, and the interactive engineering scene. Use opacity and transform for scroll choreography; avoid decorative motion, bounce, and layout-shifting animation. Scroll-pinned content must release cleanly into the next section and remain understandable in normal document flow on narrow screens. Respect `prefers-reduced-motion`: disable autoplay and scroll-linked movement and provide readable static content. Pause the logo marquee on hover and keyboard focus. Keep motion functional when JavaScript or WebGL is unavailable.

## Components and behavior

Implement components as local React and Tailwind CSS using the design tokens. Do not require shadcn or Aceternity UI, Magic UI, or registry-generated components. Reuse local components where they serve existing routes, but keep new and updated UI aligned with this system.

The engineering lab's 3D facility is an illustrative, parametric concept model driven by the visible configuration inputs. It is not an engineering-grade CAD model and must not be presented as a construction-ready design. Lazy-load the WebGL scene and provide a static visual fallback.

Keep the homepage hero, primary enquiry action, and relevant engineering photograph prominent on first load. Preserve responsive navigation, tabs, accessible accordions, galleries, forms, and engineering calculators. Use descriptive image alternatives. Contact and product enquiries must use the shared company contact configuration; calculations, displayed results, and enquiry drafts must share validated input values and explicit units.

Keep the primary header to five top-level navigation destinations; group additional section anchors into labeled dropdowns and keep the consultation CTA separate. Use native hash links with smooth scrolling and preserve the sticky-header scroll offset. Reduce scroll and dropdown movement for `prefers-reduced-motion` while keeping all destinations usable.

Use only supplied and verified names, roles, and portraits for team profiles. When a portrait is not available, show a clearly labeled initials placeholder instead of an invented photograph.

## Review

Review desktop and narrow mobile layouts, keyboard access and visible focus, reduced motion, and text zoom. Check reading order and critical content without JavaScript. Exercise navigation, tabs, galleries, accordions, forms, enquiry journeys, calculator inputs, invalid values, and recovery. Verify the commitments sequence, marquee pause/static behavior, team profile placeholders, and lab scene fallback. Keep static-export routes and behavior working.
