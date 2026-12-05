import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateLab,
  initialLab,
  labGeometry,
  thermalStorage,
  solarLayout,
  panelPositions,
} from "../lib/engineering.ts";
import { size, defaults } from "../lib/sizing.ts";

test("total exterior height controls volume independently of floor area", () => {
  const r = calculateLab({ ...initialLab, floors: 2 });
  assert.equal(r.valid, true);
  assert.equal(r.areaM2, 2000);
  assert.equal(r.volumeM3, 8000);
  const g = labGeometry(r);
  assert.equal(g.height, 8);
  assert.equal(g.floors, 2);
  assert.equal(g.height / g.length, 8 / 40);
});
test("invalid input cannot produce results or geometry", () => {
  for (const patch of [
    { length: NaN },
    { width: Infinity },
    { floors: 1.5 },
    { equipment: 2.2 },
    { occupancy: 0 },
    { height: 31 },
    { hvac: "Unknown" },
  ]) {
    const r = calculateLab({ ...initialLab, ...patch });
    assert.equal(r.valid, false);
    assert.equal("coolingTr" in r, false);
    assert.ok(r.errors.length);
  }
});
test("legacy lab coefficient units and rounding are explicitly retained", () => {
  const r = calculateLab(initialLab);
  assert.equal(r.coolingTr, 59); // round(1000*.045 + 45*.12 + 6*1.5)
  assert.equal(r.airflowCfm, 23600);
  assert.ok(r.warnings.some((w) => w.includes("unverified empirical")));
  assert.ok(r.warnings.some((w) => w.includes("not sized")));
});
test("water cylinder volume and thermal capacity agree with independent energy balance", () => {
  const t = thermalStorage(2, 3, 6);
  assert.ok(Math.abs(t.volumeM3 - 3 * Math.PI) < 1e-10);
  assert.ok(
    Math.abs(t.energyKwh - (1000 * 3 * Math.PI * 4.186 * 6) / 3600) < 1e-10,
  );
  const r = calculateLab({
    ...initialLab,
    tankDiameter: 2,
    tankHeight: 3,
    tankDelta: 6,
  });
  const g = labGeometry(r);
  assert.equal(g.tank.diameter, 2);
  assert.equal(g.tank.height, 3);
  assert.ok(g.tank.x - g.tank.diameter / 2 > g.length / 2);
  assert.equal(g.tank.volumeM3, r.tank.volumeM3);
});
test("missing TES information removes capacity and tank; disabled options remove geometry", () => {
  assert.equal(calculateLab(initialLab).tank, null);
  for (const n of [NaN, 0, -1, Infinity, 31])
    assert.equal(
      calculateLab({
        ...initialLab,
        tankDiameter: 2,
        tankHeight: 3,
        tankDelta: n,
      }).tank,
      null,
    );
  const r = calculateLab({
    ...initialLab,
    solar: false,
    tes: false,
    tankDiameter: 2,
    tankHeight: 3,
    tankDelta: 6,
  });
  assert.equal(r.tank, null);
  assert.equal(r.solar, null);
  assert.deepEqual(labGeometry(r).panels, []);
});
test("PV adapters preserve count, setbacks, gaps and dimensions over supported roof sizes", () => {
  for (const [l, w] of [
    [10, 10],
    [40, 25],
    [200, 150],
    [10, 150],
    [200, 10],
    [2.28, 1.13],
    [0.5, 0.5],
  ]) {
    const m = solarLayout(l, w, l < 3 ? 0 : 0.5);
    const p = panelPositions(m);
    assert.equal(p.length, m.count);
    assert.ok(Math.abs(m.kwp - m.count * 0.55) < 1e-9);
    for (const v of p) {
      assert.ok(v.x - v.length / 2 >= -l / 2 + m.setback - 1e-9);
      assert.ok(v.x + v.length / 2 <= l / 2 - m.setback + 1e-9);
      assert.ok(v.z - v.width / 2 >= -w / 2 + m.setback - 1e-9);
      assert.ok(v.z + v.width / 2 <= w / 2 - m.setback + 1e-9);
    }
    if (m.columns > 1 && p.length > 1)
      assert.ok(Math.abs(p[1].x - p[0].x - m.panelLength - 0.02) < 1e-9);
  }
  const r = calculateLab(initialLab);
  assert.equal(labGeometry(r).panels.length, r.solar.count);
  assert.equal(r.solar.count, 330);
});
test("service numeric results retain sensible and refrigeration component units", () => {
  const h = size("hvac", defaults("hvac"));
  assert.ok(Math.abs(h.metrics.coolingKw - 8.59344) < 1e-8);
  assert.ok(
    Math.abs(h.metrics.coolingTr - h.metrics.coolingKw / 3.517) < 1e-10,
  );
  const c = size("cold", {
    ...defaults("cold"),
    length: "2",
    width: "2",
    height: "2",
    ambient: "20",
    target: "0",
    incoming: "20",
    mass: "3600",
    hours: "10",
  });
  assert.ok(Math.abs(c.metrics.refrigerationKw - 8.67836) < 1e-8);
  assert.equal(c.metrics.incomingMassKg, 3600);
});
