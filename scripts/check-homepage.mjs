// Browser smoke test against the static export: node scripts/check-homepage.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import http from "node:http";
import { spawn } from "node:child_process";
const root = path.resolve("out"),
  profile = fs.mkdtempSync(path.join(os.tmpdir(), "unexgen-homepage-qa-"));
const mime = {
  ".html": "text/html",
  ".js": "application/javascript",
  ".css": "text/css",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};
const server = http.createServer((req, res) => {
  try {
    let file = path.resolve(
      root,
      "." + decodeURIComponent(new URL(req.url, "http://local").pathname),
    );
    if (file !== root && !file.startsWith(root + path.sep))
      throw Error("Invalid path");
    if (fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
    res.setHeader(
      "Content-Type",
      mime[path.extname(file)] || "application/octet-stream",
    );
    res.end(fs.readFileSync(file));
  } catch {
    res.writeHead(404);
    res.end();
  }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const chrome =
  process.env.CHROME_PATH ||
  "C:/Program Files/Google/Chrome/Application/chrome.exe";
const child = spawn(
  chrome,
  [
    "--headless=new",
    "--remote-debugging-port=0",
    `--user-data-dir=${profile}`,
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-gpu",
    "--use-angle=swiftshader",
    "--enable-unsafe-swiftshader",
    "about:blank",
  ],
  { stdio: "ignore", windowsHide: true },
);
let socket;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function waitFor(fn, label) {
  for (let i = 0; i < 120; i++) {
    if (await fn()) return;
    await sleep(250);
  }
  throw Error(`Timed out: ${label}`);
}
try {
  await waitFor(
    () => fs.existsSync(path.join(profile, "DevToolsActivePort")),
    "Chrome startup",
  );
  const port = fs
    .readFileSync(path.join(profile, "DevToolsActivePort"), "utf8")
    .split("\n")[0];
  const target = await (
    await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, {
      method: "PUT",
    })
  ).json();
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r, j) => {
    socket.onopen = r;
    socket.onerror = j;
  });
  let id = 0;
  const pending = new Map();
  const exceptions = [];
  socket.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id) {
      const p = pending.get(m.id);
      pending.delete(m.id);
      if (m.error) p?.reject(Error(m.error.message));
      else p?.resolve(m.result);
    } else if (m.method === "Runtime.exceptionThrown")
      exceptions.push(
        m.params.exceptionDetails.exception?.description ||
          m.params.exceptionDetails.text,
      );
  };
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const n = ++id;
      pending.set(n, { resolve, reject });
      socket.send(JSON.stringify({ id: n, method, params }));
    });
  const evaluate = async (expression) => {
    const r = await send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (r.exceptionDetails) throw Error(r.exceptionDetails.text);
    return r.result.value;
  };
  await send("Page.enable");
  await send("Runtime.enable");

  for (const width of [1440, 1024, 768, 390]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height: { 1440: 900, 1024: 768, 768: 1024, 390: 844 }[width],
      deviceScaleFactor: 1,
      mobile: width === 390,
    });
    await send("Page.navigate", {
      url: `http://127.0.0.1:${server.address().port}/`,
    });
    await waitFor(
      () => evaluate('!!document.querySelector("#projects")'),
      "homepage render",
    );
    await sleep(2000);
    if (width === 1440) {
      const heading = () => evaluate(`document.querySelector('#home h1')?.textContent`);
      const first = await heading();
      await sleep(6000);
      assert.notEqual(await heading(), first, "hero image and copy advance");
      await evaluate(`document.querySelector('#home [aria-label=\"Pause slideshow\"]').click()`);
      const paused = await heading();
      await sleep(5200);
      assert.equal(await heading(), paused, "hero slideshow pauses");
      await evaluate(`document.querySelector('#home [aria-label="Show Cold storage"]').click()`);
      const next = await heading();
      assert.notEqual(next, paused, "slide selector changes slides");
      assert.ok(await evaluate(`Number(getComputedStyle(document.querySelector('#home .hero-light-scrim')).zIndex) > Number(getComputedStyle(document.querySelector('#home img.opacity-100')).zIndex)`), "light overlay stays above every slide");
      await evaluate(`document.querySelector('#home [aria-label="Hero slideshow controls"]').dispatchEvent(new KeyboardEvent('keydown', {key:'ArrowLeft', bubbles:true}))`);
      assert.equal(await heading(), paused, "left arrow key changes slides");
    }
    const ids = await evaluate(
      '[...document.querySelectorAll("main section[id]")].map(s=>s.id)',
    );
    assert.deepEqual(ids, [
      "home",
      "solutions",
      "manufacturing",
      "industries",
      "projects",
      "clients",
      "approach",
      "commitments",
      "about",
      "team",
      "faq",
      "contact",
    ]);
    assert.ok(
      await evaluate("document.documentElement.scrollWidth<=innerWidth+1"),
      "horizontal overflow",
    );
    assert.ok(await evaluate(`!!document.querySelector('#home h1') && !!document.querySelector('#home a[href="#contact"]')`));
    const heroShot = await send("Page.captureScreenshot", { format: "png" });
    fs.writeFileSync(
      path.join(profile, `hero-${width}.png`),
      Buffer.from(heroShot.data, "base64"),
    );
    const key = async (value) => {
      await send("Input.dispatchKeyEvent", {
        type: "keyDown",
        key: value,
        code: value,
        windowsVirtualKeyCode: { Escape: 27, ArrowRight: 39, ArrowDown: 40 }[
          value
        ],
      });
      await send("Input.dispatchKeyEvent", {
        type: "keyUp",
        key: value,
        code: value,
      });
    };
    if (width >= 1280) {
      const rect = await evaluate(
        '(()=>{const r=document.querySelector("#desktop-nav-trigger-solutions").getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()',
      );
      await send("Input.dispatchMouseEvent", { type: "mouseMoved", ...rect });
      await waitFor(
        () =>
          evaluate(
            'document.querySelector("#desktop-nav-trigger-solutions").getAttribute("aria-expanded")==="true"',
          ),
        "hover opens navigation",
      );
      assert.ok(
        await evaluate(
          'document.querySelector("#desktop-nav-panel-solutions").textContent.includes("fabrication capabilities")',
        ),
      );
      await sleep(180);
      const panel = await evaluate(
        '(()=>{const r=document.querySelector("#desktop-nav-panel-solutions").getBoundingClientRect();return{x:r.x+20,y:r.y+30}})()',
      );
      await send("Input.dispatchMouseEvent", { type: "mouseMoved", ...panel });
      await sleep(250);
      assert.equal(
        await evaluate(
          'document.querySelector("#desktop-nav-trigger-solutions").getAttribute("aria-expanded")',
        ),
        "true",
      );
      await send("Input.dispatchMouseEvent", {
        type: "mouseMoved",
        x: 30,
        y: 500,
      });
      await sleep(400);
      assert.equal(
        await evaluate(
          'document.querySelector("#desktop-nav-trigger-solutions").getAttribute("aria-expanded")',
        ),
        "false",
      );
      await evaluate(
        'document.querySelector("#desktop-nav-trigger-company").focus()',
      );
      await key("ArrowDown");
      await sleep(200);
      assert.ok(
        await evaluate(
          'document.activeElement.closest("#desktop-nav-panel-company")!==null',
        ),
      );
      await key("Escape");
    } else {
      await evaluate('document.querySelector("#mobile-tab-more-btn").click()');
      assert.equal(await evaluate('document.querySelector("#mobile-more-sheet").inert'), false);
      await key("Escape");
      assert.equal(await evaluate('document.querySelector("#mobile-tab-more-btn").getAttribute("aria-expanded")'), "false");
    }

    await evaluate(
      'document.documentElement.style.scrollBehavior="auto";document.querySelector("#projects").scrollIntoView({behavior:"instant"});',
    );
    await sleep(600);
    await evaluate(
      `document.querySelector('#projects button[aria-label^="Open image 2"]').click()`,
    );
    await waitFor(
      () => evaluate('document.querySelector("#projects dialog").open'),
      "project dialog",
    );
    assert.ok(
      await evaluate(
        'document.querySelector("#project-gallery-description").textContent.includes("2 / 3")',
      ),
    );
    await key("ArrowRight");
    await sleep(200);
    assert.ok(
      await evaluate(
        'document.querySelector("#project-gallery-description").textContent.includes("3 / 3")',
      ),
    );
    await key("ArrowRight");
    await sleep(200);
    assert.ok(
      await evaluate(
        'document.querySelector("#project-gallery-description").textContent.includes("1 / 3")',
      ),
    );
    const shot = await send("Page.captureScreenshot", { format: "png" });
    fs.writeFileSync(
      path.join(profile, `project-gallery-${width}.png`),
      Buffer.from(shot.data, "base64"),
    );
    await key("Escape");
    await waitFor(
      () => evaluate('!document.querySelector("#projects dialog").open'),
      "project gallery closes",
    );
    await waitFor(
      () =>
        evaluate(
          'document.activeElement.getAttribute("aria-label")?.startsWith("Open image 2")',
        ),
      "gallery focus restoration",
    );
    await evaluate(
      'document.querySelector("#faq").scrollIntoView({behavior:"instant"});document.querySelector("#faq-question-2").click()',
    );
    await sleep(300);
    assert.equal(
      await evaluate(
        'document.querySelector("#faq-question-1").getAttribute("aria-expanded")',
      ),
      "true",
    );
    assert.equal(
      await evaluate(
        'document.querySelector("#faq-question-2").getAttribute("aria-expanded")',
      ),
      "true",
    );
    await evaluate('document.querySelector("#faq-question-1").click()');
    assert.equal(
      await evaluate(
        'document.querySelector("#faq-question-2").getAttribute("aria-expanded")',
      ),
      "true",
    );
    await evaluate(
      'document.querySelector("#approach").scrollIntoView({behavior:"instant"});document.querySelector("#proc-tab-clear").click()',
    );
    await sleep(200);
    assert.equal(
      await evaluate(
        'document.querySelector("#proc-tab-clear").getAttribute("aria-selected")',
      ),
      "true",
    );
    await evaluate('document.querySelector("#proc-tab-clear").focus()');
    await key("ArrowRight");
    assert.equal(
      await evaluate(
        'document.querySelector("#proc-tab-guide").getAttribute("aria-selected")',
      ),
      "true",
    );
    await send("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-reduced-motion", value: "reduce" }],
    });
    await evaluate(
      'document.querySelector("#commitments").scrollIntoView({behavior:"instant"});document.querySelector("#tab-garantie-3").click()',
    );
    assert.equal(
      await evaluate(
        'document.querySelector("#tab-garantie-3").getAttribute("aria-selected")',
      ),
      "true",
    );
    await send("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-reduced-motion", value: "no-preference" }],
    });
    await evaluate(
      `(()=>{window.__capturedEnquiry=null;window.open=url=>{window.__capturedEnquiry=url;return null;};const form=document.querySelector('#contact-form');for(const input of form.querySelectorAll('input[required],textarea[required]')) input.value=input.type==='email'?'review@example.com':input.type==='tel'?'9876543210':'Review project';for(const select of form.querySelectorAll('select[required]'))if(!select.value)select.selectedIndex=1;form.requestSubmit();})()`,
    );
    await waitFor(
      () => evaluate('!!document.querySelector("#contact-status")'),
      "React contact feedback",
    );
    assert.ok(
      await evaluate('window.__capturedEnquiry?.startsWith("https://wa.me/")'),
    );
    console.log(
      `PASS ${width}px: section order, dropdown access, project gallery, keyboard/focus, React tabs and independent FAQs, overflow`,
    );
  }
  for (const width of [1440, 390]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width, height: width === 390 ? 844 : 900, deviceScaleFactor: 1,
      mobile: width === 390,
    });
    for (const slug of ["green-cold-storage", "hvac-solutions", "thermal-energy-storage", "solar-epc"]) {
      await send("Page.navigate", { url: `http://127.0.0.1:${server.address().port}/services/${slug}.html` });
      await waitFor(() => evaluate(`location.pathname.includes(${JSON.stringify(slug)}) && !!document.querySelector('main h1') && getComputedStyle(document.documentElement).getPropertyValue('--primary').trim() !== ''`), `service ${slug}`);
      const styles = await evaluate(`(()=>{const cta=document.querySelector('main .hero .cta'); return {primary:getComputedStyle(document.documentElement).getPropertyValue('--primary').trim(), accent:getComputedStyle(cta).backgroundColor, text:getComputedStyle(cta).color, overflow:document.documentElement.scrollWidth>innerWidth+1};})()`);
      assert.equal(styles.primary, "#102a43");
      assert.equal(styles.accent, "rgb(244, 185, 66)");
      assert.equal(styles.text, "rgb(16, 42, 67)");
      assert.equal(styles.overflow, false, `${slug} overflows at ${width}px`);
      const shot = await send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync(path.join(profile, `service-${slug}-${width}.png`), Buffer.from(shot.data, "base64"));
      console.log(`PASS ${slug} ${width}px: palette and layout`);
    }
  }
  assert.deepEqual(exceptions, [], "Uncaught browser exceptions");
  console.log(`Screenshots: ${profile}`);
} finally {
  socket?.close();
  child.kill();
  await new Promise((r) => server.close(r));
}
