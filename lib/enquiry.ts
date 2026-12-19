import { z } from "zod";
export const enquiry = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(100),
  phone: z
    .string()
    .trim()
    .regex(
      /^(?:\+?91[ -]?)?[6-9](?:[ -]?\d){9}$/,
      "Enter a valid Indian mobile number",
    ),
  email: z.union([z.literal(""), z.email().max(254)]),
  city: z.string().trim().min(2, "Enter your city").max(100),
  property: z.enum(["Residential", "Commercial", "Industrial"]),
  bill: z
    .string()
    .refine(
      (v) => !v || (/^\d{1,10}(\.\d{1,2})?$/.test(v) && Number(v) > 0),
      "Enter a positive bill amount",
    ),
  message: z.string().trim().min(3, "Tell us about your roof").max(1500),
  website: z.literal(""),
});
export type Enquiry = z.infer<typeof enquiry>;
