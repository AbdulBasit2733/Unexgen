import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import * as catalogue from "../lib/catalogue.ts";

test("global styles keep semantic tokens and motion-safe marquee behavior", () => {
  const css = fs.readFileSync("app/globals.css", "utf8");
  const afterRoot = css.slice(css.indexOf("}", css.indexOf(":root")) + 1);
  assert.match(css, /overflow-x:\s*clip/);
  assert.match(css, /--surface-elevated:/);
  assert.match(css, /@keyframes\s+client-marquee-scroll/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.doesNotMatch(afterRoot, /#[0-9a-fA-F]{3,8}\b/);
  assert.doesNotMatch(css, /transition:\s*all\b/);
  assert.doesNotMatch(css, /100vw/);
});

test("layout follows the Stitch Poppins system and global chrome uses local components", () => {
  const layout = fs.readFileSync("app/layout.tsx", "utf8");
  const header = fs.readFileSync("components/site-header.tsx", "utf8");
  const wa = fs.readFileSync("components/whatsapp-float.tsx", "utf8");
  assert.match(layout, /Poppins/);
  assert.match(header, /aria-label="Main navigation"/);
  assert.doesNotMatch(wa, /transition-all/);
});

test("header keeps five primary destinations, animated nested links and smooth reduced-motion-safe anchors", () => {
  const header = fs.readFileSync("components/site-header.tsx", "utf8");
  const css = fs.readFileSync("app/globals.css", "utf8");
  const design = fs.readFileSync("DESIGN.md", "utf8");
  const nav = header.slice(
    header.indexOf("const nav:"),
    header.indexOf("const dropdownTransition"),
  );

  assert.equal((nav.match(/^  \{/gm) || []).length, 5);
  for (const section of [
    "home",
    "solutions",
    "manufacturing",
    "industries",
    "engineering-lab",
    "approach",
    "commitments",
    "projects",
    "about",
    "team",
    "updates",
    "faq",
    "contact",
  ]) {
    assert.match(nav, new RegExp(`/#${section}`));
  }
  assert.match(header, /AnimatePresence/);
  assert.match(header, /aria-expanded=\{expanded\}/);
  assert.match(header, /aria-controls=\{`mobile-nav-panel-\$\{id\}`\}/);
  assert.match(header, /event\.key !== 'Escape'/);
  assert.match(header, /Request a Consultation/);
  assert.match(css, /html\s*\{\s*scroll-behavior:\s*smooth/);
  assert.match(css, /html \{ scroll-behavior: auto; \}/);
  assert.match(
    css,
    /\.mobile-nav-submenu\.is-open[\s\S]*grid-template-rows: minmax\(0, 1fr\)/,
  );
  assert.match(design, /five top-level navigation destinations/);
});

test("client marquee loops duplicated logos accessibly and pauses on keyboard focus", () => {
  const marquee = fs.readFileSync("components/clients-marquee.tsx", "utf8");
  const css = fs.readFileSync("app/globals.css", "utf8");
  assert.match(marquee, /aria-hidden=\{duplicate \|\| undefined\}/);
  assert.match(marquee, /inert=\{duplicate \|\| undefined\}/);
  assert.match(marquee, /tabIndex=\{0\}/);
  assert.match(
    css,
    /\.client-marquee:focus-within[\s\S]*animation-play-state:\s*paused/,
  );
  assert.match(
    css,
    /client-marquee-set\[aria-hidden='true'\][^{]*\{\s*display:\s*none/,
  );
});

test("homepage keeps section anchors, scroll commitments, live 3D lab, team profiles and product gallery", () => {
  const page = fs.readFileSync("app/page.tsx", "utf8");
  const home = fs.readFileSync("components/stitch-main.tsx", "utf8");
  const hero = fs.readFileSync("components/scroll-facility-hero.tsx", "utf8");
  const scene = fs.readFileSync("components/engineering-lab-scene.tsx", "utf8");
  const gallery = fs.readFileSync("components/product-gallery.tsx", "utf8");
  for (const id of [
    "home",
    "solutions",
    "commitments",
    "engineering-lab",
    "clients",
    "projects",
    "about",
    "team",
    "contact",
  ]) {
    assert.match(home, new RegExp(`id="${id}"`));
  }
  assert.match(page, /tab-garantie-\$\{step \+ 1\}/);
  assert.match(
    home,
    /<EngineeringLabScene configuration=\{labConfiguration\} view=\{labView\}/,
  );
  assert.match(home, /<ScrollFacilityHero targetRef=\{heroRef\}/);
  assert.match(hero, /new THREE\.WebGLRenderer/);
  assert.match(hero, /sceneFailed/);
  assert.match(hero, /hero-scene-fallback-image/);
  assert.match(hero, /from 'three'/);
  assert.match(hero, /from 'gsap'/);
  assert.match(hero, /ScrollTrigger/);
  assert.match(hero, /webglcontextlost/);
  assert.match(hero, /renderer\.setAnimationLoop\(null\)/);
  assert.match(hero, /hvac/);
  assert.match(hero, /solar/);
  assert.match(hero, /storage/);
  assert.match(home, /Musharraf Khan/);
  assert.match(home, /Mukhtadeer Khan/);
  assert.match(home, /Mojez Khan/);
  assert.match(home, /Danish Khan/);
  assert.match(scene, /<Canvas/);
  assert.match(scene, /OrbitControls/);
  assert.match(scene, /configuration\.solar/);
  assert.match(scene, /configuration\.tes/);
  assert.match(scene, /configuration\.hvac/);
  assert.match(scene, /3D preview unavailable/);
  assert.match(gallery, /count\s*>\s*1/);
  assert.match(gallery, /tabular-nums/);
});

test("FAQ accordion uses independent accessible states, animated panels and stateful chevrons", () => {
  const page = fs.readFileSync("app/page.tsx", "utf8");
  const home = fs.readFileSync("components/stitch-main.tsx", "utf8");
  const css = fs.readFileSync("app/globals.css", "utf8");
  const faq = home.slice(
    home.indexOf('<section id="faq"'),
    home.indexOf('<section id="contact"'),
  );
  const panels = [
    ...faq.matchAll(
      /id="faq-answer-(\d+)" className="faq-panel" role="region" aria-labelledby="faq-question-(\d+)" aria-hidden="(true|false)"( inert)?/g,
    ),
  ];

  assert.equal(panels.length, 4);
  assert.deepEqual(
    panels.map(([, id, labelledBy, hidden, inert]) => [
      id,
      labelledBy,
      hidden,
      Boolean(inert),
    ]),
    [
      ["1", "1", "false", false],
      ["2", "2", "true", true],
      ["3", "3", "true", true],
      ["4", "4", "true", true],
    ],
  );
  assert.equal((faq.match(/className="faq-heading"/g) || []).length, 4);
  assert.doesNotMatch(faq, /faq-panel hidden/);
  assert.match(
    page,
    /panel\.setAttribute\('aria-hidden', String\(!expanded\)\)/,
  );
  assert.match(page, /panel\.inert = !expanded/);
  assert.match(page, /setAttribute\('data-open', String\(expanded\)\)/);
  assert.match(
    faq,
    /className="faq-item rounded-xl bg-neutral-card overflow-hidden" data-open="true"/,
  );
  assert.match(css, /grid-template-rows:\s*minmax\(0, 0fr\)/);
  assert.match(
    css,
    /\.faq-panel\[aria-hidden='false'\][\s\S]*grid-template-rows:\s*minmax\(0, 1fr\)/,
  );
  assert.match(
    css,
    /\.faq-toggle\[aria-expanded='true'\] \.faq-icon[\s\S]*transform:\s*rotate\(180deg\)/,
  );
  assert.match(
    css,
    /\.faq-item\[data-open='true'\][\s\S]*border-color:\s*var\(--primary\)/,
  );
  assert.match(
    css,
    /\.faq-toggle\s*\{[\s\S]*padding:\s*var\(--space-4\) var\(--space-6\)/,
  );
  assert.match(
    css,
    /@media \(max-width: 639px\)[\s\S]*\.faq-toggle\s*\{[\s\S]*padding:\s*var\(--space-4\) var\(--space-4\)/,
  );
  assert.match(
    css,
    /@media \(prefers-reduced-motion: reduce\)[\s\S]*\.faq-panel \{ transition: none; \}/,
  );
});

test("resolvePrefill validates service and product pairs and rejects mismatched or unknown queries", () => {
  assert.equal(typeof catalogue.resolvePrefill, "function");
  assert.deepEqual(
    catalogue.resolvePrefill(
      "?service=green-cold-storage&product=Solar-powered+cold+room",
    ),
    { service: "green-cold-storage", product: "Solar-powered cold room" },
  );
  assert.deepEqual(
    catalogue.resolvePrefill(
      "?service=solar-epc&product=Solar-powered+cold+room",
    ),
    { service: "solar-epc", product: "" },
  );
  assert.deepEqual(
    catalogue.resolvePrefill("?service=invalid&product=Anything"),
    { service: "", product: "" },
  );
});

test("active routes retain service UI and remove unused UI registry dependencies", () => {
  const servicePage = fs.readFileSync("app/services/[slug]/page.tsx", "utf8");
  const packageJson = JSON.parse(fs.readFileSync("package.json", "utf8"));
  const spotlight = fs.readFileSync("components/ui/spotlight-card.tsx", "utf8");
  assert.match(servicePage, /SpotlightCard/);
  assert.match(servicePage, /BentoGrid/);
  assert.match(spotlight, /--spot-x/);
  for (const removed of [
    "@base-ui/react",
    "@tabler/icons-react",
    "class-variance-authority",
    "cn",
    "framer-motion",
  ]) {
    assert.equal(packageJson.dependencies?.[removed], undefined);
    assert.equal(packageJson.devDependencies?.[removed], undefined);
  }
});

test("static export includes visible homepage content and the requested team", () => {
  const html = fs.readFileSync("out/index.html", "utf8");
  assert.match(html, /"@type":"Organization"/);
  assert.match(html, /20 MT Green Cold Storage/);
  assert.match(html, /OUR TEAM/);
  assert.match(html, /Musharraf Khan/);
  assert.match(html, /Danish Khan/);
  assert.match(html, /Portrait to be provided/);
  assert.doesNotMatch(html, /style="[^"]*opacity:\s*0\b/);
});
