export const salesNumber = "918275582562";
export const salesEmail = "office.unexgentechnology@gmail.com";
export function whatsapp(message = "") {
  return (
    "https://wa.me/" +
    salesNumber +
    (message ? "?text=" + encodeURIComponent(message) : "")
  );
}
