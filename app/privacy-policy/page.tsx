import Link from "next/link";
import { salesEmail } from "@/lib/contact";
export const metadata = {
  title: "Privacy policy",
  alternates: { canonical: "/privacy-policy" },
};
export default function Privacy() {
  return (
    <main id="main" className="legal">
      <h1>Privacy policy</h1>
      <p>
        The solar calculator runs in your browser. When you request a quote,
        Unexgen uses your contact details and property information to assess the
        request and respond.
      </p>
      <p>
        Our hosting, spam protection and email providers process request data to
        deliver enquiries and prevent abuse. Google Analytics and Vercel
        Analytics measure website use. Google Analytics may use cookies. You can
        manage cookies through your browser settings.
      </p>
      <p>
        To ask about your information or request a correction or deletion, email{" "}
        <a href={"mailto:" + salesEmail}>{salesEmail}</a>.
      </p>
      <Link href="/">Return home</Link>
    </main>
  );
}
