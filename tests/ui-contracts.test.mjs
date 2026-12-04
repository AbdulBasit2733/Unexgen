import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import * as catalogue from '../lib/catalogue.ts'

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

test('Hero, ProductGallery, and HomePage upper sections preserve IDs, Bento structure, and tabular-nums', () => {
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

test('resolvePrefill validates service and product pairs and rejects mismatched or unknown queries', () => {
  assert.equal(typeof catalogue.resolvePrefill, 'function')
  assert.deepEqual(
    catalogue.resolvePrefill('?service=green-cold-storage&product=Solar-powered+cold+room'),
    { service: 'green-cold-storage', product: 'Solar-powered cold room' },
  )
  assert.deepEqual(
    catalogue.resolvePrefill('?service=solar-epc&product=Solar-powered+cold+room'),
    { service: 'solar-epc', product: '' },
  )
  assert.deepEqual(
    catalogue.resolvePrefill('?service=invalid&product=Anything'),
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

test('Active files reachable from app/ use lucide-react icons, CSS tokens, no glued arrows, and Bento service pages', () => {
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
    assert.doesNotMatch(src, /[↗←↓→]/, `${file} must use SVG icons instead of glued Unicode arrows`)
    if (file !== 'app/layout.tsx') {
      assert.doesNotMatch(src, /#[0-9a-fA-F]{3,8}\b/, `${file} must use CSS tokens instead of hex literals`)
    }
  }
  const servicePage = fs.readFileSync('app/services/[slug]/page.tsx', 'utf8')
  assert.match(servicePage, /SpotlightCard/)
})

test('Static export out/index.html preserves visible SSR content and Organization + FAQPage JSON-LD', () => {
  const html = fs.readFileSync('out/index.html', 'utf8')
  assert.match(html, /"@type":"Organization"/)
  assert.match(html, /"@type":"FAQPage"/)
  assert.match(html, /20 MT Green Cold Storage/)
  assert.match(html, /What clients say/)
  assert.match(html, /Frequently asked questions/)
  assert.match(html, /Request a quote/)
  assert.doesNotMatch(html, /style="[^"]*opacity:\s*0\b/)
})

test('Final review regressions: native no-JS FAQ details, @layer CSS cascade, SSR-clean AnimateIn, 320px/1024px responsive guards, Contact marquee pause, and ResizableNavbar reduced motion', () => {
  const css = fs.readFileSync('app/globals.css', 'utf8')
  const faq = fs.readFileSync('components/faq-section.tsx', 'utf8')
  const animateIn = fs.readFileSync('components/animate-in.tsx', 'utf8')
  const header = fs.readFileSync('components/site-header.tsx', 'utf8')
  const page = fs.readFileSync('app/page.tsx', 'utf8')
  const contact = fs.readFileSync('components/contact-section.tsx', 'utf8')
  const nav = fs.readFileSync('components/ui/resizable-navbar.tsx', 'utf8')
  const html = fs.readFileSync('out/index.html', 'utf8')

  // 1. FAQ uses native <details>/<summary> for 100% no-JS accessibility
  assert.match(faq, /<details\b/)
  assert.match(faq, /<summary\b/)
  assert.doesNotMatch(css, /\.faq-panel\s*\{[^}]*opacity:\s*0/)

  // 2. globals.css wraps custom component classes in @layer components so Tailwind utilities win
  assert.match(css, /@layer\s+components\s*\{/)
  assert.doesNotMatch(css, /\.cta,\s*\.textlink\s*\{[^}]*white-space:\s*nowrap/)

  // 3. AnimateIn emits no inline translateY in static out/index.html
  assert.match(animateIn, /initial=\{false\}/)
  assert.doesNotMatch(html, /translateY\(12px\)/)

  // 4. Mobile header hides inline quote CTA below 420px and provides it in MobileNavMenu
  assert.match(header, /max-\[420px\]:hidden/)

  // 5. Product cards defer 6/3/3 split to xl: (1280px+) so 1024px cards do not clip
  assert.match(page, /xl:col-span-3/)

  // 6. Contact capability marquee includes keyboard-accessible aria-pressed pause toggle
  assert.match(contact, /aria-pressed/)

  // 7. ResizableNavbar respects useReducedMotion in NavItems and MobileNavMenu
  assert.equal((nav.match(/useReducedMotion/g) || []).length >= 3, true)
})
