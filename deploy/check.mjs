import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";
import assert from "node:assert/strict";

const server = spawn(process.execPath, ["server.js"], {
  env: { ...process.env, PORT: "3012" },
  stdio: "inherit",
});
const url = "http://127.0.0.1:3012";
try {
  for (let i = 0; i < 100 && server.exitCode === null; i++) {
    if (await fetch(url).catch(() => null)) break;
    await sleep(150);
  }
  const home = await fetch(url);
  assert.equal(home.status, 200);
  const html = await home.text();
  const css = html.match(/href="(\/_next\/static\/[^"]+\.css)"/);
  assert.match(home.headers.get("link"), /<\/llms\.txt>/);
  for (const path of [
    "/contact",
    "/about",
    "/privacy-policy",
    "/terms-and-conditions",
  ]) {
    assert.ok(html.includes('href="' + path + '"'), path);
    assert.equal((await fetch(url + path)).status, 200);
  }
  const md = await fetch(url, { headers: { Accept: "text/markdown" } });
  assert.match(md.headers.get("content-type"), /^text\/markdown/);
  assert.equal(await md.text(), await (await fetch(url + "/index.md")).text());
  assert.match(
    await (await fetch(url + "/llms.txt")).text(),
    /solutions\/carbon-accounting/,
  );
  assert.match(
    await (await fetch(url + "/robots.txt")).text(),
    /Content-Signal: search=yes, ai-train=no/,
  );
  const sitemap = await (await fetch(url + "/sitemap.xml")).text();
  assert.ok(sitemap.includes("/contact</loc>"));
  assert.equal(
    sitemap.match(/<url>/g).length,
    sitemap.match(/<lastmod>/g).length,
  );
  const card = await (
    await fetch(url + "/.well-known/mcp/server-card.json")
  ).json();
  const rpc = async (method, params) => {
    const response = await fetch(
      url + new URL(card.transport.endpoint).pathname,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json, text/event-stream",
        },
        body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
      },
    );
    assert.equal(response.status, 200);
    return (await response.json()).result;
  };
  assert.deepEqual(
    (await rpc("initialize", { protocolVersion: card.protocolVersion }))
      .serverInfo,
    card.serverInfo,
  );
  assert.deepEqual((await rpc("tools/list")).tools, card.tools);
  const catalogue = await rpc("tools/call", {
    name: "list_solutions",
    arguments: {},
  });
  assert.equal(JSON.parse(catalogue.content[0].text).solutions.length, 6);
  const estimate = await rpc("tools/call", {
    name: "estimate_solar",
    arguments: { bill: 6000, tariff: 10, area: 20, offset: 90 },
  });
  assert.equal(JSON.parse(estimate.content[0].text).capacityKWp, 2);
  assert.ok(
    (
      await rpc("tools/call", {
        name: "estimate_solar",
        arguments: { area: -1 },
      })
    ).isError,
  );
  console.log(
    "Verified discovery, Markdown negotiation, sitemap, contact links and MCP tools.",
  );
  assert.ok(css, "Missing stylesheet");
  for (const path of [
    css[1],
    "/solutions/carbon-accounting",
    "/images/villa.webp",
    "/_next/image?url=%2Fimages%2Fvilla.webp&w=640&q=75",
  ]) {
    const response = await fetch(url + path);
    assert.equal(response.status, 200, path);
  }
  const invalid = await fetch(url + "/api/enquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{}",
  });
  assert.equal(invalid.status, 400);
  console.log(
    "Verified archived server, pages, CSS, images and enquiry validation.",
  );
} finally {
  server.kill();
}
