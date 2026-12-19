export const gaMeasurementId = "G-NJBPJCXLT5";
export const siteUrl = "https://unexgentechnology.in";

export const salesNumber = "918275582562";
export const whatsappDisplay = "+91 82755 82562";
export const primaryPhoneHref = "tel:+917972745051";
export const primaryPhoneDisplay = "+91 79727 45051";
export const primaryPhoneSchema = "+91-7972745051";
export const salesEmail = "office.unexgentechnology@gmail.com";

export const companyProfile = {
  legalName: "Unexgen Technology Pvt. Ltd.",
  shortName: "Unexgen Technology",
  tagline: "Engineering the Next Generation of Industry.",
  url: siteUrl,
  email: salesEmail,
  phoneHref: primaryPhoneHref,
  phoneDisplay: primaryPhoneDisplay,
  phoneSchema: primaryPhoneSchema,
  whatsappNumber: salesNumber,
  whatsappDisplay,
  hoursDisplay: "Monday to Saturday, 9 AM to 5 PM (subject to confirmation)",
  address: {
    streetAddress: "Chikalthana MIDC, Naregaon",
    city: "Chhatrapati Sambhajinagar",
    formerCityName: "Aurangabad",
    localityDisplay: "Chhatrapati Sambhajinagar (Aurangabad)",
    region: "Maharashtra",
    postalCode: "431001",
    countryCode: "IN",
    countryName: "India",
    shortLine:
      "Chikalthana MIDC, Chhatrapati Sambhajinagar (Aurangabad), Maharashtra",
    fullLine:
      "Chikalthana MIDC, Naregaon, Chhatrapati Sambhajinagar (Aurangabad), Maharashtra, India",
  },
  serviceAreas: [
    "Chhatrapati Sambhajinagar",
    "Aurangabad",
    "Chikalthana MIDC",
    "Waluj MIDC",
    "Shendra MIDC",
    "Jalna",
    "Marathwada",
    "Maharashtra",
  ],
} as const;

export const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://in.linkedin.com/in/unexgen-technology-24539739a",
    label: "Unexgen Technology on LinkedIn",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/u.nexgen.technology/",
    label: "Unexgen Technology on Instagram",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61584401981736",
    label: "Unexgen Technology on Facebook",
  },
] as const;

export function whatsapp(message = "") {
  return (
    "https://wa.me/" +
    salesNumber +
    (message ? "?text=" + encodeURIComponent(message) : "")
  );
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackGaEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>,
) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", eventName, params ?? {});
  }
}
