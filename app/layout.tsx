import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsappFloat } from "@/components/whatsapp-float";
import "./globals.css";
import { Poppins } from "next/font/google";
import { cn } from "@/lib/utils";

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://unexgentechnology.in"),
  title:
    "Unexgen Technology Pvt. Ltd. | Engineering the Next Generation of Industry",
  description:
    "Precision manufacturing, intelligent cooling systems, technical consultancy and integrated energy solutions for India's industrial future.",
  keywords: [
    "Cold Storage Company India",
    "Solar Cold Storage Solutions",
    "Green Cold Storage",
    "Thermal Energy Storage",
    "HVAC Engineering Company",
    "Solar EPC Company",
    "Industrial Refrigeration Solutions",
    "Sustainable Cooling Solutions",
    "Renewable Energy Engineering",
    "Cold Chain Infrastructure",
    "Solar Panel Installation",
    "Industrial HVAC Systems",
    "Green Energy Technology",
  ],
  generator: "Next.js",
  authors: [{ name: "Unexgen Technology Pvt. Ltd." }],
  creator: "Unexgen Technology",
  publisher: "Unexgen Technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "Unexgen Technology Pvt. Ltd. | Engineering the Next Generation of Industry",
    description:
      "Precision manufacturing, intelligent cooling systems, technical consultancy and integrated energy solutions for India's industrial future.",
    url: "https://unexgentechnology.in",
    siteName: "Unexgen Technology",
    images: [
      {
        url: "/images/greencoldstorage2.png",
        width: 1200,
        height: 630,
        alt: "Unexgen Technology - Green Cold Storage and Solar EPC",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Unexgen Technology Pvt. Ltd. | Engineering the Next Generation of Industry",
    description:
      "Precision manufacturing, intelligent cooling systems, technical consultancy and integrated energy solutions for India's industrial future.",
    images: ["/images/greencoldstorage2.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#115740",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://unexgentechnology.in/#organization",
        name: "Unexgen Technology Pvt. Ltd.",
        url: "https://unexgentechnology.in",
        logo: "https://unexgentechnology.in/android-chrome-192x192.png",
        image: "https://unexgentechnology.in/images/greencoldstorage2.png",
        description:
          "Green cooling and renewable energy engineering for a sustainable future.",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Chikalthana MIDC, Naregaon",
          addressLocality: "Chhatrapati Sambhajinagar (Aurangabad)",
          addressRegion: "Maharashtra",
          postalCode: "431001",
          addressCountry: "IN",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-7972745051",
          contactType: "customer service",
          email: "office.unexgentechnology@gmail.com",
          availableLanguage: ["English", "Hindi", "Marathi"],
        },
        sameAs: [
          "https://linkedin.com",
          "https://facebook.com",
          "https://instagram.com",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://unexgentechnology.in/#website",
        url: "https://unexgentechnology.in",
        name: "Unexgen Technology Pvt. Ltd.",
        description: "Green Cold Storage & Solar EPC Solutions",
        publisher: {
          "@id": "https://unexgentechnology.in/#organization",
        },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={cn("light bg-background font-sans", poppins.variable)}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <SiteHeader />
        {children}
        <SiteFooter />
        <WhatsappFloat />
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
