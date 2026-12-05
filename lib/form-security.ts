export const ALLOWED_INDUSTRIES = [
  "Industrial Manufacturing",
  "Agriculture & Horticulture",
  "Food Processing",
  "Pharmaceutical Industries",
  "Warehousing & Logistics",
  "Healthcare",
  "Commercial Infrastructure",
] as const;

export const ALLOWED_SERVICES = [
  "Industrial Manufacturing",
  "HVAC & Industrial Cooling",
  "Green Cold Storage",
  "Thermal Energy Storage",
  "Solar EPC & Renewable Energy",
  "Engineering Consultancy",
] as const;

export const SERVICE_SLUG_TO_OPTION: Record<
  string,
  (typeof ALLOWED_SERVICES)[number]
> = {
  "hvac-solutions": "HVAC & Industrial Cooling",
  "green-cold-storage": "Green Cold Storage",
  "thermal-energy-storage": "Thermal Energy Storage",
  "solar-epc": "Solar EPC & Renewable Energy",
};

export const FORM_COOLDOWN_MS = 5000;
export const MAX_WHATSAPP_MESSAGE_LENGTH = 1800;

const CONTROL_AND_BIDI_RE =
  /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u202A-\u202E\u2066-\u2069\uFEFF]/g;
const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[A-Za-z]{2,}$/;
const PHONE_ALLOWED_CHARS_RE = /^\+?[\d\s()-]+$/;
const ANGLE_OR_SCHEME_RE = /[<>]|(?:javascript|data|vbscript):/i;
const URL_IN_NAME_RE = /https?:\/\/|www\./i;

export function sanitizePlainText(
  input: unknown,
  maxLength: number,
  allowNewlines = false,
): string {
  if (typeof input !== "string") return "";
  const cleaned = input
    .replace(/\r\n?/g, "\n")
    .replace(CONTROL_AND_BIDI_RE, "");

  const normalized = allowNewlines
    ? cleaned
        .split("\n")
        .map((line) => line.replace(/[ \t]+/g, " ").trim())
        .join("\n")
        .replace(/\n{3,}/g, "\n\n")
        .trim()
    : cleaned.replace(/\s+/g, " ").trim();

  return normalized.slice(0, maxLength);
}

export type ConsultationField =
  | "fullName"
  | "company"
  | "email"
  | "phone"
  | "industry"
  | "service"
  | "location"
  | "requirements";

export type ConsultationFormInput = {
  fullName?: unknown;
  company?: unknown;
  email?: unknown;
  phone?: unknown;
  industry?: unknown;
  service?: unknown;
  location?: unknown;
  requirements?: unknown;
  website?: unknown; // Honeypot field
};

export type ValidatedConsultation = {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  industry: (typeof ALLOWED_INDUSTRIES)[number];
  service: (typeof ALLOWED_SERVICES)[number];
  location: string;
  requirements: string;
};

export type ConsultationValidationResult =
  | {
      ok: true;
      data: ValidatedConsultation;
      whatsappMessage: string;
    }
  | {
      ok: false;
      spam: boolean;
      errors: Partial<Record<ConsultationField, string>>;
      generalError: string;
    };

export function validateConsultationForm(
  raw: ConsultationFormInput,
): ConsultationValidationResult {
  const honeypot = sanitizePlainText(raw.website, 200);
  if (honeypot.length > 0) {
    return {
      ok: false,
      spam: true,
      errors: {},
      generalError: "",
    };
  }

  const errors: Partial<Record<ConsultationField, string>> = {};

  const fullName = sanitizePlainText(raw.fullName, 80);
  const nameLetters = (fullName.match(/\p{L}/gu) || []).length;
  if (
    fullName.length < 2 ||
    nameLetters < 2 ||
    ANGLE_OR_SCHEME_RE.test(fullName) ||
    URL_IN_NAME_RE.test(fullName)
  ) {
    errors.fullName = "Enter a valid full name (2–80 characters, no links).";
  }

  const company = sanitizePlainText(raw.company, 120);
  if (
    company.length < 2 ||
    !/[\p{L}\p{N}]/u.test(company) ||
    ANGLE_OR_SCHEME_RE.test(company)
  ) {
    errors.company = "Enter your company or facility name (2–120 characters).";
  }

  const email = sanitizePlainText(raw.email, 254).toLowerCase();
  if (
    !email ||
    email.length > 254 ||
    email.includes("..") ||
    !EMAIL_RE.test(email)
  ) {
    errors.email = "Enter a valid work email address (for example, name@company.in).";
  }

  const phone = sanitizePlainText(raw.phone, 20);
  if (phone.length > 0) {
    const digits = phone.replace(/\D/g, "");
    const startsWithPlus = phone.startsWith("+");
    const validIndianMobile =
      !startsWithPlus && digits.length === 10 && /^[6-9]\d{9}$/.test(digits);
    const validIndianLandline =
      !startsWithPlus && digits.length === 11 && /^0[1-9]\d{9}$/.test(digits);
    const validPlus91 =
      startsWithPlus && digits.length === 12 && /^91[1-9]\d{9}$/.test(digits);
    const validIntlPlus =
      startsWithPlus &&
      !digits.startsWith("91") &&
      digits.length >= 10 &&
      digits.length <= 15 &&
      /^[1-9]\d{9,14}$/.test(digits);
    if (
      !PHONE_ALLOWED_CHARS_RE.test(phone) ||
      !(
        validIndianMobile ||
        validIndianLandline ||
        validPlus91 ||
        validIntlPlus
      )
    ) {
      errors.phone =
        "Enter a valid 10–15 digit phone number (for example, +91 98765 43210).";
    }
  }

  const industryRaw = sanitizePlainText(raw.industry, 80);
  if (
    !ALLOWED_INDUSTRIES.includes(
      industryRaw as (typeof ALLOWED_INDUSTRIES)[number],
    )
  ) {
    errors.industry = "Select a valid industry from the list.";
  }

  const serviceRaw = sanitizePlainText(raw.service, 80);
  if (
    !ALLOWED_SERVICES.includes(serviceRaw as (typeof ALLOWED_SERVICES)[number])
  ) {
    errors.service = "Select a valid engineering service from the list.";
  }

  const location = sanitizePlainText(raw.location, 120);
  if (location.length > 0 && ANGLE_OR_SCHEME_RE.test(location)) {
    errors.location = "Enter a valid city, MIDC area, or state without HTML tags.";
  }

  const requirements = sanitizePlainText(raw.requirements, 1000, true);
  if (requirements.length > 0 && /(?:javascript|vbscript):/i.test(requirements)) {
    errors.requirements = "Remove unsupported script links from project requirements.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      spam: false,
      errors,
      generalError: "Please review the highlighted fields before continuing.",
    };
  }

  const data: ValidatedConsultation = {
    fullName,
    company,
    email,
    phone,
    industry: industryRaw as (typeof ALLOWED_INDUSTRIES)[number],
    service: serviceRaw as (typeof ALLOWED_SERVICES)[number],
    location,
    requirements,
  };

  const lines = [
    "Unexgen | Engineering consultation request",
    `Full name: ${data.fullName}`,
    `Company: ${data.company}`,
    `Email: ${data.email}`,
    ...(data.phone ? [`Phone: ${data.phone}`] : []),
    `Industry: ${data.industry}`,
    `Required service: ${data.service}`,
    ...(data.location ? [`Project location: ${data.location}`] : []),
    ...(data.requirements
      ? [`Project requirements: ${data.requirements}`]
      : []),
  ];

  const whatsappMessage = lines
    .join("\n")
    .slice(0, MAX_WHATSAPP_MESSAGE_LENGTH);

  return {
    ok: true,
    data,
    whatsappMessage,
  };
}
