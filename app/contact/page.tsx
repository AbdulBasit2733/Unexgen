import { Contact } from "@/components/contact";
export const metadata = {
  title: "Contact Unexgen",
  description:
    "Request a solar or sustainability consultation from Unexgen Technology in Maharashtra.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact Unexgen", url: "/contact" },
};
export default function ContactPage() {
  return (
    <main id="main" style={{ paddingTop: 90 }}>
      <h1 className="sr-only">Contact Unexgen</h1>
      <Contact />
    </main>
  );
}
