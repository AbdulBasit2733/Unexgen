import assert from "node:assert/strict";
import test from "node:test";
import nodemailer from "nodemailer";
import { POST } from "../app/api/enquiries/route.ts";

const data = {
  name: "Test Customer",
  phone: "9876543210",
  city: "Pune",
  email: "test@example.com",
  property: "Commercial",
  bill: "5000",
  message: "Quote for <roof> & panels",
  website: "",
};
const submit = (changes = {}) =>
  POST(
    new Request("http://localhost/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, ...changes }),
    }),
  );

test("enquiry validation, SMTP routing and rate limits", async (t) => {
  for (const key of [
    "SMTP_PASS",
    "SMTP_USER",
    "ENQUIRY_TO",
    "ENQUIRY_CC",
    "UPSTASH_REDIS_REST_URL",
    "UPSTASH_REDIS_REST_TOKEN",
  ])
    delete process.env[key];
  const sales = "sales@unexgentechnology.in";
  let mail;
  const sendMail = t.mock.fn(async (message) => {
    mail = message;
    return { accepted: [sales], rejected: [] };
  });
  t.mock.method(nodemailer, "createTransport", () => ({ sendMail }));
  assert.equal((await submit()).status, 503);
  process.env.SMTP_PASS = "dummy";
  assert.equal((await submit({ website: "spam" })).status, 400);
  assert.equal((await submit({ email: "bad" })).status, 400);
  assert.equal(sendMail.mock.callCount(), 0);
  assert.equal((await submit()).status, 200);
  assert.equal(mail.from.address, "website@unexgentechnology.in");
  assert.equal(mail.to, sales);
  assert.equal(mail.cc, "director@unexgentechnology.in");
  assert.equal(mail.replyTo, data.email);
  assert.match(mail.html, /&lt;roof&gt; &amp; panels/);
  assert.match(mail.html, /wa.me\/919876543210/);
  assert.ok(mail.text.includes(data.message));
  assert.equal((await submit({ email: "", bill: "" })).status, 200);
  assert.equal(mail.replyTo, undefined);
  assert.ok(!mail.text.includes("Monthly"));
  sendMail.mock.mockImplementationOnce(async () => ({
    accepted: [mail.cc],
    rejected: [sales],
  }));
  t.mock.method(console, "error", () => {});
  assert.equal((await submit()).status, 502);
  sendMail.mock.mockImplementationOnce(async () => {
    throw new Error("SMTP failure");
  });
  assert.equal((await submit()).status, 502);
  assert.equal((await submit()).status, 200);
  assert.equal((await submit()).status, 429);
  assert.equal(sendMail.mock.callCount(), 5);
});

test("sustainability enquiries use the selected service without solar wording", async () => {
  const { enquiry } = await import("../lib/enquiry.ts");
  const { enquiryMessage } = await import("../lib/enquiry-mail.ts");
  for (const property of [
    "Green Cold Storage",
    "CBG Consulting",
    "Carbon Accounting",
  ]) {
    const message = enquiryMessage(
      enquiry.parse({ ...data, property, bill: "" }),
    );
    assert.equal(
      message.subject,
      "New website enquiry | " + property + " | Pune",
    );
    assert.ok(message.html.includes(property + " enquiry"));
    assert.ok(message.text.includes("Solution: " + property));
  }
});
