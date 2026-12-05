// Browser smoke test against the static export: node scripts/check-solar-viewer.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import http from "node:http";
import { spawn } from "node:child_process";
const root = path.resolve("out"),
  profile = fs.mkdtempSync(path.join(os.tmpdir(), "unexgen-solar-qa-"));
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
  const widths = process.env.SOLAR_QA_WIDTHS
    ? process.env.SOLAR_QA_WIDTHS.split(",").map(Number)
    : [1440, 1024, 768, 390];
  for (const width of widths) {
    if (process.env.SOLAR_QA_REDUCED)
      await send("Emulation.setEmulatedMedia", {
        features: [{ name: "prefers-reduced-motion", value: "reduce" }],
      });
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height: { 1440: 900, 1024: 768, 768: 1024, 390: 844 }[width] || 900,
      deviceScaleFactor: 1,
      mobile: width === 390,
    });
    await send("Page.navigate", {
      url: `http://127.0.0.1:${server.address().port}/`,
    });
    await waitFor(
      () => evaluate('!!document.querySelector("#engineering-lab")'),
      "lab render",
    );
    await sleep(2000);
    await evaluate(
      'document.documentElement.style.scrollBehavior="auto";document.querySelector("#engineering-lab [role=group]").parentElement.scrollIntoView({behavior:"instant"})',
    );
    await waitFor(
      () => evaluate('!!document.querySelector("#engineering-lab canvas")'),
      "WebGL scene",
    );
    await sleep(1000);
    assert.ok(
      await evaluate(
        'document.querySelector("#engineering-lab").textContent.includes("181.5 kWp")',
      ),
    );
    assert.ok(
      await evaluate("document.documentElement.scrollWidth <= innerWidth+1"),
      "horizontal overflow",
    );
    const click = async (text) => {
      assert.ok(
        await evaluate(
          `(()=>{const b=[...document.querySelectorAll('#engineering-lab button')].find(b=>b.textContent.trim()===${JSON.stringify(text)});b?.click();return !!b})()`,
        ),
        `Missing ${text}`,
      );
      await sleep(750);
    };
    for (const v of [
      "Interior",
      "Cutaway",
      "Exploded",
      "Blueprint",
      "Isometric",
      "Exterior",
    ])
      await click(v);
    for (const layer of [
      "Walls",
      "Roof assembly",
      "Room labels",
      "PV modules",
      "People",
      "Building services",
      "Schematic connections",
    ]) {
      await click(layer);
      assert.equal(
        await evaluate(
          `document.querySelector('#engineering-lab').textContent.includes('181.5 kWp')`,
        ),
        true,
      );
    }
    await click("Reset viewer");
    await evaluate(
      `(()=>{const select=document.querySelector('select[aria-label="Module specification"]');select.value='400';select.dispatchEvent(new Event('change',{bubbles:true}));})()`,
    );
    await waitFor(
      () =>
        evaluate(
          'document.querySelector("#engineering-lab").textContent.includes("176 kWp")',
        ),
      "module specification updates capacity",
    );
    await click("Reset inputs");
    await evaluate(
      `(()=>{const input=document.querySelector('#solar-floors');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,'2');input.dispatchEvent(new Event('input',{bubbles:true}));})()`,
    );
    await waitFor(
      () =>
        evaluate(
          'document.querySelector("#engineering-lab").textContent.includes("2,000 m²")',
        ),
      "floor area update",
    );
    await click("Expand preview");
    await waitFor(
      () =>
        evaluate(
          'document.querySelector("#engineering-lab dialog").open && document.querySelectorAll("#engineering-lab canvas").length===1',
        ),
      "single expanded canvas",
    );
    await sleep(1500);
    assert.equal(await evaluate("document.body.style.overflow"), "hidden");
    await send("Input.dispatchKeyEvent", {
      type: "keyDown",
      key: "Escape",
      windowsVirtualKeyCode: 27,
      nativeVirtualKeyCode: 27,
      code: "Escape",
    });
    await send("Input.dispatchKeyEvent", {
      type: "keyUp",
      key: "Escape",
      windowsVirtualKeyCode: 27,
      nativeVirtualKeyCode: 27,
      code: "Escape",
    });
    await waitFor(
      () => evaluate('!document.querySelector("#engineering-lab dialog").open'),
      "Escape close",
    );
    await waitFor(
      () =>
        evaluate(
          'document.activeElement?.textContent.includes("Expand preview")',
        ),
      "focus restoration",
    );
    await click("Reset inputs");
    await waitFor(
      () => evaluate('document.querySelector("#solar-floors").value==="1"'),
      "reset configuration",
    );
    await evaluate(
      `(()=>{const select=document.querySelector('#engineering-lab select:not([aria-label])');select.value='0';select.dispatchEvent(new Event('change',{bubbles:true}));})()`,
    );
    await waitFor(
      () =>
        evaluate(
          'document.querySelector("#engineering-lab").textContent.includes("Physical row 1:")',
        ),
      "row inspection",
    );
    await evaluate(
      `(()=>{const input=document.querySelector('#solar-length');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,'');input.dispatchEvent(new Event('input',{bubbles:true}));})()`,
    );
    await waitFor(
      () =>
        evaluate(
          'document.querySelector("#engineering-lab").textContent.includes("Enter length") && !document.querySelector("#engineering-lab canvas")',
        ),
      "invalid input suppresses scene",
    );
    await click("Reset inputs");
    await waitFor(
      () => evaluate('!!document.querySelector("#engineering-lab canvas")'),
      "scene recovery",
    );
    const contextLoss = await evaluate(
      `(()=>{const canvas=document.querySelector('#engineering-lab canvas');const ext=canvas.getContext('webgl2')?.getExtension('WEBGL_lose_context');if(ext)ext.loseContext();return !!ext;})()`,
    );
    if (contextLoss) {
      await waitFor(
        () =>
          evaluate(
            'document.querySelector("#engineering-lab").textContent.includes("3D unavailable")',
          ),
        "calculated fallback on context loss",
      );
      await click("Retry 3D");
      await waitFor(
        () => evaluate('!!document.querySelector("#engineering-lab canvas")'),
        "WebGL retry",
      );
    }
    await evaluate(
      'document.querySelector("#engineering-lab canvas").scrollIntoView({block:"center",behavior:"instant"})',
    );
    await sleep(800);
    const shot = await send("Page.captureScreenshot", { format: "png" });
    fs.writeFileSync(
      path.join(profile, `solar-${width}.png`),
      Buffer.from(shot.data, "base64"),
    );
    await click("Interior");
    const interior = await send("Page.captureScreenshot", { format: "png" });
    fs.writeFileSync(
      path.join(profile, `solar-interior-${width}.png`),
      Buffer.from(interior.data, "base64"),
    );
    await click("Expand preview");
    await waitFor(
      () => evaluate('!!document.querySelector("dialog canvas")'),
      "expanded interior",
    );
    await evaluate(
      'document.querySelector("dialog canvas").scrollIntoView({block:"center",behavior:"instant"})',
    );
    await sleep(800);
    const expanded = await send("Page.captureScreenshot", { format: "png" });
    fs.writeFileSync(
      path.join(profile, `solar-expanded-${width}.png`),
      Buffer.from(expanded.data, "base64"),
    );
    await click("Close");
    console.log(
      `PASS ${width}px: live scene, six views, input updates, one expanded canvas, Escape, focus restoration, reset, no horizontal overflow`,
    );
  }
  assert.deepEqual(exceptions, [], "Uncaught browser exceptions");
  console.log(`Screenshots: ${profile}`);
} finally {
  socket?.close();
  child.kill();
  await new Promise((r) => server.close(r));
}
