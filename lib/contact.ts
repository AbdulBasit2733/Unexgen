export const salesNumber = "918275582562";
export const salesEmail = "office.unexgentechnology@gmail.com";
export const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    label: "Unexgen Technology on LinkedIn",
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    label: "Unexgen Technology on Instagram",
  },
  {
    name: "Facebook",
    href: "https://facebook.com",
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
