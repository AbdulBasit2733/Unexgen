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

test("header retains five destinations, hover disclosures and accessible Tailwind states", () => {
  const header = fs.readFileSync("components/site-header.tsx", "utf8");
  const data = header.slice(
    header.indexOf("export const nav:"),
    header.indexOf("export function SiteHeader"),
  );
  assert.equal((data.match(/^  \{/gm) || []).length, 5);
  for (const id of [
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
    "faq",
    "contact",
  ])
    assert.match(data, new RegExp("/#" + id));
  for (const pattern of [
    /onPointerEnter/,
    /onPointerLeave/,
    /aria-expanded/,
    /aria-controls/,
    /description/,
    /motion-reduce:transition-none/,
    /inert=/,
    /Escape/,
  ])
    assert.match(header, pattern);
  assert.doesNotMatch(header, /AnimatePresence|classList/);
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
    /client-marquee-set\[aria-hidden=['"]true['"]\][^{]*\{\s*display:\s*none/,
  );
});

test("homepage keeps section anchors, scroll commitments, live 3D lab, team profiles and product gallery", () => {
  const page = fs.readFileSync("app/page.tsx", "utf8");
  const home =
    fs.readFileSync("components/stitch-main.tsx", "utf8") +
    fs.readFileSync("components/solar-lab.tsx", "utf8") +
    fs.readFileSync("components/homepage-hero.tsx", "utf8") +
    fs.readFileSync("components/commitments-section.tsx", "utf8") +
    fs.readFileSync("components/projects-section.tsx", "utf8");
  const hero = fs.readFileSync("components/scroll-facility-hero.tsx", "utf8");
  const scene = fs.readFileSync("components/solar-scene.tsx", "utf8");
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
  assert.doesNotMatch(page, /"use client"|classList|querySelector/);
  assert.match(home, /useMotionValueEvent/);
  assert.match(home, /<SolarLab \/>/);
  assert.match(home, /<ScrollFacilityHero targetRef=\{heroRef\}/);
  assert.match(hero, /new THREE\.WebGLRenderer/);
  assert.match(hero, /sceneFailed/);
  assert.match(hero, /hero-scene-fallback-image/);
  assert.match(hero, /from ['"]three['"]/);
  assert.match(hero, /from ['"]gsap['"]/);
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
  assert.match(scene, /l\.panels/);
  assert.match(scene, /cellTexture/);
  assert.match(scene, /SolarFacilityLayout/);
  assert.match(home, /3D unavailable/);
  assert.match(gallery, /count\s*>\s*1/);
  assert.match(gallery, /tabular-nums/);
});

test("FAQ keeps independent React state and accessible Tailwind animation", () => {
  const faq = fs.readFileSync("components/faq-section.tsx", "utf8");
  for (const pattern of [
    /setOpened/,
    /list.filter/,
    /aria-expanded=\{open\}/,
    /aria-hidden=\{!open\}/,
    /inert=\{!open\}/,
    /grid-rows-\[1fr\]/,
    /grid-rows-\[0fr\]/,
    /rotate-180/,
    /motion-reduce:transition-none/,
  ])
    assert.match(faq, pattern);
  assert.doesNotMatch(faq, /classList|setAttribute/);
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

test("brand logo, max-lg radius rule, footer socials and floating controls are wired", () => {
  const brand = fs.readFileSync("components/nav-brand.tsx", "utf8");
  const footer = fs.readFileSync("components/site-footer.tsx", "utf8");
  const wa = fs.readFileSync("components/whatsapp-float.tsx", "utf8");
  const top = fs.readFileSync("components/scroll-to-top.tsx", "utf8");
  const css = fs.readFileSync("app/globals.css", "utf8");
  assert.match(brand, /logo-white-bg\.png/);
  assert.match(brand, /brightness-0/);
  assert.match(footer, /logo-white-bg\.png/);
  assert.match(footer, /brightness-0/);
  assert.match(footer, /aria-label="Social media"/);
  assert.doesNotMatch(wa, /pathname\s*===\s*["']\/["']/);
  assert.match(top, /aria-label="Scroll to top"/);
  assert.doesNotMatch(css, /--radius-xl:/);
  for (const dir of ["app", "components"]) {
    for (const entry of fs.readdirSync(dir, {
      recursive: true,
      withFileTypes: true,
    })) {
      if (!entry.isFile() || !/\.(tsx|ts|css)$/.test(entry.name)) continue;
      const content = fs.readFileSync(
        `${entry.parentPath}/${entry.name}`,
        "utf8",
      );
      assert.doesNotMatch(
        content,
        /\brounded-(?:xl|2xl|3xl)\b/,
        `Unexpected radius > lg in ${entry.parentPath}/${entry.name}`,
      );
    }
  }
});

test("static export includes visible homepage content and the requested team", () => {
  const html = fs.readFileSync("out/index.html", "utf8");
  assert.match(html, /"@type":"Organization"/);
  assert.match(html, /20 MT Green Cold Storage/);
  assert.match(html, /Our team:/);
  assert.match(html, /Musharraf Khan/);
  assert.match(html, /Danish Khan/);
  assert.match(html, /Portrait to be provided/);
  assert.doesNotMatch(html, /style="[^"]*opacity:\s*0\b/);
});

test("static export includes Google tag, GBP LocalBusiness schema, consistent NAP and local solar SEO", () => {
  const homeHtml = fs.readFileSync("out/index.html", "utf8");
  const solarHtml = fs.readFileSync("out/services/solar-epc.html", "utf8");
  assert.match(homeHtml, /G-NJBPJCXLT5/);
  assert.match(homeHtml, /LocalBusiness/);
  assert.match(homeHtml, /FAQPage/);
  assert.match(homeHtml, /Chhatrapati Sambhajinagar/);
  assert.match(homeHtml, /Aurangabad/);
  assert.match(homeHtml, /Chikalthana MIDC/);
  assert.match(solarHtml, /G-NJBPJCXLT5/);
  assert.match(solarHtml, /"@type":"Service"/);
  assert.match(solarHtml, /"@type":"BreadcrumbList"/);
  assert.match(solarHtml, /Solar Consultation/i);
  assert.match(solarHtml, /Solar Installation/i);
  for (const dir of ["app", "components", "lib"]) {
    for (const entry of fs.readdirSync(dir, {
      recursive: true,
      withFileTypes: true,
    })) {
      if (!entry.isFile() || !/\.(tsx|ts)$/.test(entry.name)) continue;
      const content = fs.readFileSync(
        `${entry.parentPath}/${entry.name}`,
        "utf8",
      );
      assert.doesNotMatch(
        content,
        /Chilkalthana/i,
        `Unexpected Chikalthana typo in ${entry.parentPath}/${entry.name}`,
      );
    }
  }
});

test("mobile tab navigation renders 4 primary tabs + More overflow sheet when > 5 items", () => {
  const mobileNav = fs.readFileSync("components/mobile-tab-nav.tsx", "utf8");
  const homeHtml = fs.readFileSync("out/index.html", "utf8");
  assert.match(mobileNav, /MAX_VISIBLE_TABS\s*=\s*5/);
  assert.match(mobileNav, /mobileNavItems\.length\s*>\s*MAX_VISIBLE_TABS/);
  assert.match(mobileNav, /slice\(0,\s*MAX_VISIBLE_TABS\s*-\s*1\)/);
  assert.match(mobileNav, /sticky bottom-0/);
  assert.match(mobileNav, /aria-label="Mobile tab navigation"/);
  assert.match(mobileNav, /aria-expanded=\{moreOpen\}/);
  assert.match(mobileNav, /aria-controls="mobile-more-sheet"/);
  assert.match(mobileNav, /inert=\{!moreOpen\}/);
  assert.match(mobileNav, /Escape/);
  assert.match(mobileNav, /motion-reduce:transition-none/);
  assert.match(homeHtml, /aria-label="Mobile tab navigation"/);
  assert.match(homeHtml, /id="mobile-tab-more-btn"/);
  assert.match(homeHtml, /id="mobile-more-sheet"/);
  assert.equal((homeHtml.match(/<h1\b/g) || []).length, 1);
});

test("containers stretch full-width up to 1440px and contact form enforces security attributes", () => {
  const css = fs.readFileSync("app/globals.css", "utf8");
  const form = fs.readFileSync("components/managed-form.tsx", "utf8");
  assert.match(css, /max-width:\s*1440px/);
  assert.match(form, /noValidate/);
  assert.match(form, /name="website"/);
  assert.match(form, /tabIndex=\{-1\}/);
  assert.match(form, /FORM_COOLDOWN_MS/);
  assert.match(form, /validateConsultationForm/);
  for (const dir of ["app", "components"]) {
    for (const entry of fs.readdirSync(dir, {
      recursive: true,
      withFileTypes: true,
    })) {
      if (!entry.isFile() || !/\.(tsx|ts|css)$/.test(entry.name)) continue;
      const content = fs.readFileSync(
        `${entry.parentPath}/${entry.name}`,
        "utf8",
      );
      assert.doesNotMatch(
        content,
        /\bmax-w-7xl\b/,
        `Unexpected max-w-7xl in ${entry.parentPath}/${entry.name}`,
      );
    }
  }
});
