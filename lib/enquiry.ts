import { serviceNames } from "./services.ts";
import { z } from "zod";

export const fieldLimits = {
  name: 100,
  phone: 22,
  email: 254,
  city: 100,
  bill: 13,
  message: 1500,
};

export const enquiry = z.strictObject({
  name: z
    .string()
    .trim()
    .min(2, "Enter your full name")
    .max(fieldLimits.name, "Use up to 100 characters")
    .regex(
      /^\p{L}[\p{L}\p{M}\p{Zs}.'’\u200c\u200d-]*$/u,
      "Use letters, spaces, apostrophes, periods or hyphens",
    ),
  phone: z
    .string()
    .trim()
    .max(fieldLimits.phone)
    .regex(
      /^(?:\+?91[ -]?)?[6-9](?:[ -]?\d){9}$/,
      "Enter a valid Indian mobile number",
    ),
  email: z
    .string()
    .trim()
    .max(fieldLimits.email)
    .refine(
      (value) => !value || z.email().safeParse(value).success,
      "Enter a valid email address",
    ),
  city: z
    .string()
    .trim()
    .min(2, "Enter your city")
    .max(fieldLimits.city, "Use up to 100 characters")
    .regex(
      /^(?=.*\p{L})[\p{L}\p{M}\p{N}\p{Zs}.,'’()\u200c\u200d-]+$/u,
      "Enter a city name with letters",
    ),
  property: z.enum(
    ["Residential", "Commercial", "Industrial", ...serviceNames],
    {
      error: "Choose a solution",
    },
  ),
  bill: z
    .string()
    .trim()
    .max(fieldLimits.bill)
    .refine(
      (v) => !v || (/^\d{1,10}(\.\d{1,2})?$/.test(v) && Number(v) > 0),
      "Enter a positive amount with up to two decimal places",
    ),
  message: z
    .string()
    .trim()
    .min(3, "Tell us about your project")
    .max(fieldLimits.message, "Use up to 1,500 characters")
    .regex(/\p{L}/u, "Add a short description of your enquiry")
    .refine(
      (value) => !/\p{Cc}/u.test(value.replace(/[\r\n\t]/g, "")),
      "Remove unsupported characters",
    ),
  website: z.literal(""),
});
export type Enquiry = z.infer<typeof enquiry>;
