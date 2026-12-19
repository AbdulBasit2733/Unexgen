import Link from "next/link";
export const metadata = {
  title: "Terms and conditions",
  alternates: { canonical: "/terms-and-conditions" },
};
export default function Terms() {
  return (
    <main id="main" className="legal">
      <h1>Terms and conditions</h1>
      <p>
        Solar calculations and rooftop illustrations are for initial planning
        only. Actual installation capacity, generation and savings depend on
        site conditions, tariff rules and engineering review.
      </p>
      <p>
        A quote request starts a conversation. Project scope, pricing and
        warranties are subject to a separate written agreement with Unexgen
        Technology Pvt. Ltd.
      </p>
      <Link href="/">Return home</Link>
    </main>
  );
}
