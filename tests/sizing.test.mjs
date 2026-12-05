import test from "node:test";
import assert from "node:assert/strict";
import { defaults, size, estimateText } from "../lib/sizing.ts";
import { validateProduct } from "../lib/catalogue.ts";
import { whatsapp } from "../lib/contact.ts";

test("Solar chooses the better orientation and respects clearances and module gaps", () => {
  const values = defaults("solar");
  const result = size("solar", values);
  assert.deepEqual(result.outputs, ["27 panels", "14.85 kWp DC"]);
  assert.equal(result.model.columns * result.model.rows, 27);
  assert.deepEqual(
    size("solar", { ...values, length: "2.28", width: "1.13", setback: "0" })
      .outputs,
    ["1 panels", "0.55 kWp DC"],
  );
  assert.deepEqual(
    size("solar", { ...values, length: ".5", width: ".5", setback: "0" })
      .outputs,
    ["0 panels", "0 kWp DC"],
  );
  assert.ok(size("solar", { ...values, setback: "4" }).error);
});
test("HVAC air, envelope, internal and occupant loads use consistent units", () => {
  const values = defaults("hvac");
  assert.deepEqual(size("hvac", values).outputs, [
    "8.59 kW cooling",
    "2.44 TR",
  ]);
  assert.ok(size("hvac", { ...values, people: "1.5" }).error);
  assert.ok(size("hvac", { ...values, target: "32", ambient: "25" }).error);
});
test("Cold storage uses volume, sensible product load and heat ingress", () => {
  const values = {
    ...defaults("cold"),
    length: "2",
    width: "2",
    height: "2",
    ambient: "20",
    target: "0",
    incoming: "20",
    mass: "3600",
    hours: "10",
  };
  // Envelope 0.12 kW + infiltration 0.0264 kW + fruit pull-down 7.4 kW, plus 15%.
  assert.deepEqual(size("cold", values).outputs, [
    "8 m³ internal volume",
    "8.68 kW refrigeration",
  ]);
  assert.ok(size("cold", { ...values, hours: "0" }).error);
  assert.ok(size("cold", { ...values, mass: "" }).error);
});
test("Latest values, assumptions and results survive WhatsApp encoding", () => {
  const values = { ...defaults("hvac"), people: "22" };
  const result = size("hvac", values);
  const message = estimateText(
    "HVAC Solutions",
    "hvac",
    values,
    result,
    "A&B + Pune",
  );
  const url = new URL(whatsapp(message));
  assert.equal(url.pathname, "/918275582562");
  assert.equal(url.searchParams.get("text"), message);
  for (const part of [
    "Occupants: 22",
    ...result.outputs,
    result.assumptions,
    "A&B + Pune",
  ])
    assert.ok(message.includes(part));
});
test("The catalogue permits one through four images only", () => {
  for (let count = 0; count <= 5; count++) {
    const p = {
      title: "Product",
      description: "Description",
      service: "solar-epc",
      images: Array(count).fill({ file: "pv.jpg", alt: "Solar panel" }),
    };
    if (count >= 1 && count <= 4) assert.equal(validateProduct(p), p);
    else assert.throws(() => validateProduct(p));
  }
});
