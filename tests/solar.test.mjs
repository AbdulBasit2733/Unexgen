import test from "node:test";
import assert from "node:assert/strict";
import { estimate } from "../lib/solar.ts";
import { enquiry } from "../lib/enquiry.ts";
test("limited roof caps generation and savings", () => {
  const r = estimate(6000, 10, 20, 90);
  assert.equal(r.capacity, 2);
  assert.equal(r.required, 20);
  assert.equal(Math.round(r.generation * 12), 2920);
  assert.equal(Math.round(r.savings * 12), 29200);
});
test("target caps savings even with space left over", () => {
  const r = estimate(4000, 8, 500, 75);
  assert.equal(r.consumption, 500);
  assert.equal(Math.round(r.savings), 3000);
  assert.ok(r.required < 500);
  for (const n of [0, -1, Infinity, NaN])
    assert.throws(() => estimate(4000, n, 500, 75));
  assert.throws(() => estimate(4000, 8, 30, 101));
});
test("Indian phone, optional email, bot trap and bill checks", () => {
  const data = {
    name: "Test User",
    city: "Pune",
    phone: "+91 98765 43210",
    email: "",
    website: "",
    bill: "",
    message: "Solar quote",
    property: "Commercial",
  };
  assert.ok(enquiry.safeParse(data).success);
  assert.ok(
    enquiry.safeParse({
      ...data,
      name: "सई देशमुख",
      city: "छत्रपती संभाजीनगर",
      message: "माझ्या घरासाठी सौर ऊर्जा हवी आहे.",
    }).success,
  );
  assert.ok(
    enquiry.safeParse({
      ...data,
      name: "O’Neil",
      city: "Navi Mumbai",
      bill: " 3450.50 ",
      message: "Please review my rooftop estimate.\n25 m² available.",
    }).success,
  );
  for (const patch of [
    { name: "12345" },
    { name: "  " },
    { city: "12345" },
    { city: "Pune\nCity" },
    { property: "Other" },
    { bill: "1.123" },
    { bill: "0" },
    { message: "..." },
    { message: "a".repeat(1501) },
    { message: "hi\u0000there" },
    { unexpected: true },
    { phone: "12345" },
    { website: "spam" },
    { bill: "-1" },
    { email: "invalid" },
  ])
    assert.ok(!enquiry.safeParse({ ...data, ...patch }).success);
});
