import test from "node:test";
import assert from "node:assert/strict";
import {
  ALLOWED_INDUSTRIES,
  ALLOWED_SERVICES,
  MAX_WHATSAPP_MESSAGE_LENGTH,
  sanitizePlainText,
  validateConsultationForm,
} from "../lib/form-security.ts";

const validPayload = {
  fullName: "Rajesh Kulkarni",
  company: "Marathwada Precision Pvt. Ltd.",
  email: "Rajesh.Kulkarni@Company.in",
  phone: "+91 98765 43210",
  industry: ALLOWED_INDUSTRIES[0],
  service: ALLOWED_SERVICES[4],
  location: "Chikalthana MIDC, Chhatrapati Sambhajinagar",
  requirements: "180 kWp rooftop solar installation and VRF cooling.",
  website: "",
};

test("sanitizePlainText strips control and Unicode bidi override characters and enforces length", () => {
  const dirty = "  Hello\u0000\u0007\u202E   world\r\n\r\n\r\nNext\t\tline  ";
  assert.equal(sanitizePlainText(dirty, 100, false), "Hello world Next line");
  assert.equal(sanitizePlainText(dirty, 100, true), "Hello world\n\nNext line");
  assert.equal(sanitizePlainText("abcdefghij", 5, false), "abcde");
});

test("validateConsultationForm accepts valid inputs and normalizes email and WhatsApp payload", () => {
  const res = validateConsultationForm(validPayload);
  assert.equal(res.ok, true);
  if (!res.ok) return;
  assert.equal(res.data.email, "rajesh.kulkarni@company.in");
  assert.match(res.whatsappMessage, /Full name: Rajesh Kulkarni/);
  assert.match(res.whatsappMessage, /Required service: Solar EPC & Renewable Energy/);
  assert.ok(res.whatsappMessage.length <= MAX_WHATSAPP_MESSAGE_LENGTH);

  // Also accepts 10-digit Indian mobile without +91 and empty optional phone
  assert.equal(
    validateConsultationForm({ ...validPayload, phone: "9876543210" }).ok,
    true,
  );
  assert.equal(
    validateConsultationForm({ ...validPayload, phone: "" }).ok,
    true,
  );
});

test("validateConsultationForm flags honeypot bot submissions without field error noise", () => {
  const bot = validateConsultationForm({
    ...validPayload,
    website: "https://spam.example",
  });
  assert.equal(bot.ok, false);
  if (bot.ok) return;
  assert.equal(bot.spam, true);
  assert.deepEqual(bot.errors, {});
});

test("validateConsultationForm rejects malformed names, emails, phones, script schemes and tampered selects", () => {
  const invalid = validateConsultationForm({
    fullName: "<script>alert(1)</script>",
    company: " ",
    email: "invalid@domain",
    phone: "12345",
    industry: "Injected Industry",
    service: "Injected Service",
    location: "<img onerror=1>",
    requirements: "javascript:alert(1)",
    website: "",
  });
  assert.equal(invalid.ok, false);
  if (invalid.ok) return;
  assert.equal(invalid.spam, false);
  for (const field of [
    "fullName",
    "company",
    "email",
    "phone",
    "industry",
    "service",
    "location",
    "requirements",
  ]) {
    assert.ok(invalid.errors[field], `Expected error for ${field}`);
  }
});

test("validateConsultationForm caps oversized requirements within WhatsApp message limit", () => {
  const huge = validateConsultationForm({
    ...validPayload,
    requirements: "A".repeat(5000),
  });
  assert.equal(huge.ok, true);
  if (!huge.ok) return;
  assert.equal(huge.data.requirements.length, 1000);
  assert.ok(huge.whatsappMessage.length <= MAX_WHATSAPP_MESSAGE_LENGTH);
});
