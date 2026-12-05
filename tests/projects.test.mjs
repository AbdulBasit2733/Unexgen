import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { projects } from "../lib/projects.ts";
test("project records have unique ids and nonempty, accessible image collections", () => {
  assert.ok(projects.length > 0);
  assert.equal(new Set(projects.map((p) => p.id)).size, projects.length);
  for (const p of projects) {
    assert.ok(p.title.trim());
    assert.ok(p.summary.trim());
    assert.ok(p.images.length > 0);
    assert.equal(new Set(p.images.map((i) => i.src)).size, p.images.length);
    for (const image of p.images) {
      assert.ok(image.alt.trim());
      assert.ok(image.caption.trim());
      assert.ok(fs.existsSync("public" + image.src));
    }
  }
});
test("the confirmed cold-storage image associations preserve the existing cover", () => {
  const project = projects.find((p) => p.id === "20-mt-green-cold-storage");
  assert.deepEqual(
    project.images.map((i) => i.src),
    [
      "/images/greencoldstorage2.png",
      "/images/greencoldstorage1.png",
      "/images/greencoldstorage3.png",
    ],
  );
});
