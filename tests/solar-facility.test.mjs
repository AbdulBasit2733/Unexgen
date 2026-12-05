import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateSolar,
  generateSolarFacilityLayout,
  solarDefaults,
} from "../lib/solar-facility.ts";
test("solar defaults reconcile rows, DC power, area and total-height volume", () => {
  const r = calculateSolar(solarDefaults);
  assert.equal(r.valid, true);
  assert.equal(r.pv.count, 330);
  assert.equal(r.pv.kwp, 181.5);
  assert.equal(r.usableArea, 936);
  assert.equal(r.volume, 8000);
  const two = calculateSolar({ ...solarDefaults, floors: 2 });
  assert.equal(two.area, 2000);
  assert.equal(two.volume, 8000);
  const g = generateSolarFacilityLayout(r);
  assert.equal(g.panels.length, 330);
  assert.equal(g.pv.rows * g.pv.columns, 330);
});
test("invalid dimensions, modules and counts produce no layout result", () => {
  for (const c of [
    { length: NaN },
    { width: Infinity },
    { height: 0 },
    { floors: 1.5 },
    { floors: 11 },
    { setback: -1 },
    { setback: 20 },
    { watts: 999 },
  ]) {
    const r = calculateSolar({ ...solarDefaults, ...c });
    assert.equal(r.valid, false);
    assert.ok(r.errors.length);
    assert.equal("pv" in r, false);
  }
});
test("zero-fit roof is a valid empty array with a warning", () => {
  const r = calculateSolar({
    ...solarDefaults,
    length: 10,
    width: 10,
    setback: 4.9,
  });
  assert.equal(r.valid, true);
  assert.equal(r.pv.count, 0);
  assert.equal(generateSolarFacilityLayout(r).panels.length, 0);
  assert.ok(r.warnings.some((w) => w.includes("No complete")));
});
test("module bounds and gaps hold at extreme and slender building sizes for both modules", () => {
  for (const [length, width] of [
    [10, 10],
    [10, 150],
    [200, 10],
    [200, 150],
    [40, 25],
  ])
    for (const watts of [400, 550]) {
      const r = calculateSolar({ ...solarDefaults, length, width, watts }),
        g = generateSolarFacilityLayout(r);
      assert.equal(g.panels.length, r.pv.count);
      assert.ok(Math.abs((r.pv.count * watts) / 1000 - r.pv.kwp) < 1e-8);
      for (const p of g.panels) {
        assert.ok(p.x - p.length / 2 >= -length / 2 + 0.5 - 1e-8);
        assert.ok(p.x + p.length / 2 <= length / 2 - 0.5 + 1e-8);
        assert.ok(p.z - p.width / 2 >= -width / 2 + 0.5 - 1e-8);
        assert.ok(p.z + p.width / 2 <= width / 2 - 0.5 + 1e-8);
      }
      if (g.panels.length > 1 && g.pv.columns > 1)
        assert.ok(
          Math.abs(g.panels[1].x - g.panels[0].x - g.panels[0].length - 0.02) <
            1e-8,
        );
    }
});
test("floors, sample room bounds and placement are deterministic", () => {
  const r = calculateSolar({ ...solarDefaults, height: 12, floors: 3 }),
    g = generateSolarFacilityLayout(r);
  assert.deepEqual(g, generateSolarFacilityLayout(r));
  assert.equal(g.boxes.filter((b) => /^floor-/.test(b.id)).length, 3);
  assert.equal(g.rooms.length, 9);
  assert.equal(g.people.length, 6);
  for (const room of g.rooms) {
    assert.ok(
      Math.abs(room.center[0]) + room.size[0] / 2 <= r.configuration.length / 2,
    );
    assert.ok(
      Math.abs(room.center[2]) + room.size[2] / 2 <= r.configuration.width / 2,
    );
  }
  assert.equal(g.configuration.height / g.configuration.length, 12 / 40);
});
test("context is omitted for insufficient storey height", () => {
  const r = calculateSolar({ ...solarDefaults, height: 3, floors: 2 }),
    g = generateSolarFacilityLayout(r);
  assert.equal(g.rooms.length, 0);
  assert.equal(g.people.length, 0);
  assert.equal(g.routes.filter((r) => r.kind !== "cable").length, 0);
  assert.ok(r.warnings.some((w) => w.includes("2.4 m")));
});
test("people have room clearance and ducts pass above partitions below the next floor", () => {
  const r = calculateSolar({
      ...solarDefaults,
      length: 10,
      width: 10,
      height: 6,
      floors: 2,
    }),
    g = generateSolarFacilityLayout(r);
  for (const person of g.people) {
    assert.ok(Math.abs(person.position[0]) + 0.25 < 5 - 0.16);
    assert.ok(Math.abs(person.position[2]) + 0.2 < 5 - 0.16);
    assert.ok(person.position[1] + 1.7 < (person.floor + 1) * g.storey);
  }
  for (const route of g.routes.filter((r) => r.kind === "duct")) {
    const ceiling = (route.floor + 1) * g.storey;
    assert.ok(route.points[0][1] + 0.11 < ceiling);
    const wallTop = Math.max(
      ...g.boxes
        .filter((b) => b.floor === route.floor && b.kind === "partition")
        .map((b) => b.position[1] + b.size[1] / 2),
    );
    assert.ok(route.points[0][1] - 0.11 > wallTop);
  }
  const inverter = g.boxes.find((b) => b.kind === "inverter");
  assert.ok(
    inverter.position[0] - inverter.size[0] / 2 > r.configuration.length / 2,
  );
});
