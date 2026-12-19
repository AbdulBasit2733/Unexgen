import Link from "next/link";
export default function Missing() {
  return (
    <main className="legal" id="main">
      <h1>
        404<em>.</em>
      </h1>
      <p>We couldn’t find that page.</p>
      <Link href="/">Return to Unexgen</Link>
    </main>
  );
}
