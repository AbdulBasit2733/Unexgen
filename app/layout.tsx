import { serviceName } from "@/lib/services";
import Link from "next/link";
import type { Metadata } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import {
  companyProfile as co,
  gaMeasurementId,
  siteUrl,
  socialLinks,
  whatsapp,
} from "@/lib/contact";
import { solutions, solutionPath } from "@/lib/solar";
import { Header, Brand } from "@/components/header";
import { PageMotion } from "@/components/page-motion";
import { WebMCP } from "@/components/web-mcp";
import "@fontsource-variable/manrope/index.css";
import "./globals.css";
const title = "Unexgen | Rooftop Solar Installation & Solar EPC Services";
const description =
  "Explore residential, commercial and industrial rooftop solar in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra. Estimate savings and request a site consultation.";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Unexgen" },
  description,
  alternates: { canonical: "/" },
  authors: [{ name: co.legalName }],
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: co.shortName,
    locale: "en_IN",
    type: "website",
    images: ["/images/villa.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/villa.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-image-preview": "large" },
  },
};
export const viewport = { themeColor: "#0d0f14" };
const org = siteUrl + "/#organization";
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "LocalBusiness"],
      "@id": org,
      name: co.legalName,
      url: siteUrl,
      logo: siteUrl + "/android-chrome-192x192.png",
      image: siteUrl + "/images/villa.webp",
      telephone: co.phoneSchema,
      email: co.email,
      sameAs: socialLinks.map((l) => l.href),
      address: {
        "@type": "PostalAddress",
        streetAddress: co.address.streetAddress,
        addressLocality: co.address.city,
        addressRegion: co.address.region,
        postalCode: co.address.postalCode,
        addressCountry: "IN",
      },
    },
    {
      "@type": "WebSite",
      name: co.shortName,
      url: siteUrl,
      publisher: { "@id": org },
    },
    ...solutions.map((s) => ({
      "@type": "Service",
      name: serviceName(s.type),
      provider: { "@id": org },
      areaServed: "India",
      url: siteUrl + solutionPath(s),
    })),
  ],
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body id="top">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
        />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <PageMotion />
        <WebMCP />
        {children}
        <footer>
          <svg aria-hidden="true" viewBox="0 0 400 200">
            {Array.from({ length: 24 }, (_, i) => (
              <path
                key={i}
                d={
                  "M0 220 Q " +
                  (60 + i * 7) +
                  " " +
                  i * 5 +
                  " 420 " +
                  (i * 7 - 60)
                }
              />
            ))}
          </svg>
          <div className="wrap">
            <div className="foot">
              <div>
                <Brand />
                <p>Rooftop solar design and installation in India.</p>
                {socialLinks.map((l) => (
                  <a key={l.name} href={l.href}>
                    {l.name}
                  </a>
                ))}
              </div>
              <div>
                {[
                  "Solutions",
                  "Projects",
                  "About",
                  "Team",
                  "Clients",
                  "Contact",
                ].map((t) => (
                  <a
                    key={t}
                    href={
                      (t === "About" || t === "Contact" ? "/" : "/#") +
                      t.toLowerCase()
                    }
                  >
                    {t}
                  </a>
                ))}
              </div>
              <div>
                <strong>Solutions</strong>
                {solutions.map((s) => (
                  <Link key={s.type} href={solutionPath(s)}>
                    {serviceName(s.type)}
                  </Link>
                ))}
                <Link href="/#contact">Operations & maintenance enquiries</Link>
              </div>
              <div>
                <a href={co.phoneHref}>{co.phoneDisplay}</a>
                <a href={"mailto:" + co.email}>{co.email}</a>
                <a href={whatsapp()}>WhatsApp</a>
                {co.address.shortLine}
              </div>
            </div>
            <div className="bar">
              <small>
                © {new Date().getFullYear()} {co.legalName}
              </small>
              <Link href="/privacy-policy">Privacy</Link>
              <Link href="/terms-and-conditions">Terms</Link>
              <a href="#top">Back to top ↑</a>
            </div>
          </div>
        </footer>
        {process.env.NODE_ENV === "production" && (
          <>
            {process.env.VERCEL && <Analytics />}
            <Script
              strategy="lazyOnload"
              src={
                "https://www.googletagmanager.com/gtag/js?id=" + gaMeasurementId
              }
            />
            <Script id="ga">{`window.dataLayer=window.dataLayer||[]; function gtag(){dataLayer.push(arguments)} gtag('js',new Date());gtag('config','${gaMeasurementId}');`}</Script>
          </>
        )}
      </body>
    </html>
  );
}
