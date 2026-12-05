import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { SiteHeader } from "@/components/site-header";
import { MobileTabNav } from "@/components/mobile-tab-nav";
import { SiteFooter } from "@/components/site-footer";
import { FloatingActions } from "@/components/floating-actions";
import { companyProfile, gaMeasurementId, siteUrl } from "@/lib/contact";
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
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Solar Consultation & Solar Installation in Chhatrapati Sambhajinagar (Aurangabad) | Unexgen Technology",
    template: "%s | Unexgen Technology",
  },
  description:
    "Industrial and commercial solar consultation, rooftop solar EPC installation, HVAC cooling, and green cold storage in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra.",
  keywords: [
    "Solar Consultation in Aurangabad",
    "Solar Consultation in Chhatrapati Sambhajinagar",
    "Solar Installation in Aurangabad Maharashtra",
    "Solar Installation in Chhatrapati Sambhajinagar",
    "Solar EPC Company Aurangabad",
    "Solar EPC Company Chhatrapati Sambhajinagar",
    "Rooftop Solar Installation Chikalthana MIDC",
    "Industrial Solar Waluj MIDC",
    "Solar Panel Installation Shendra MIDC",
    "Cold Storage Company India",
    "Solar Cold Storage Solutions",
    "Green Cold Storage",
    "Thermal Energy Storage",
    "HVAC Engineering Company",
    "Industrial Refrigeration Solutions",
    "Renewable Energy Engineering Maharashtra",
  ],
  generator: "Next.js",
  authors: [{ name: companyProfile.legalName }],
  creator: companyProfile.shortName,
  publisher: companyProfile.shortName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "Solar Consultation & Solar Installation in Chhatrapati Sambhajinagar (Aurangabad) | Unexgen Technology",
    description:
      "Industrial and commercial solar consultation, rooftop solar EPC installation, HVAC cooling, and green cold storage in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra.",
    url: siteUrl,
    siteName: companyProfile.shortName,
    images: [
      {
        url: "/images/greencoldstorage2.png",
        width: 1200,
        height: 630,
        alt: "Unexgen Technology - Solar EPC, HVAC and Green Cold Storage in Chhatrapati Sambhajinagar",
      },
    ],
    locale: "en_IN",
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
      "Solar Consultation & Solar Installation in Chhatrapati Sambhajinagar (Aurangabad) | Unexgen Technology",
    description:
      "Industrial and commercial solar consultation, rooftop solar EPC installation, HVAC cooling, and green cold storage in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra.",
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
  const postalAddress = {
    "@type": "PostalAddress",
    streetAddress: companyProfile.address.streetAddress,
    addressLocality: companyProfile.address.city,
    addressRegion: companyProfile.address.region,
    postalCode: companyProfile.address.postalCode,
    addressCountry: companyProfile.address.countryCode,
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: companyProfile.legalName,
        alternateName: companyProfile.shortName,
        url: siteUrl,
        logo: `${siteUrl}/android-chrome-192x192.png`,
        image: `${siteUrl}/images/greencoldstorage2.png`,
        description:
          "Solar consultation, rooftop solar EPC installation, HVAC engineering, thermal energy storage, and green cold storage in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra.",
        address: postalAddress,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: companyProfile.phoneSchema,
          contactType: "customer service",
          email: companyProfile.email,
          areaServed: "IN",
          availableLanguage: ["English", "Hindi", "Marathi"],
        },
      },
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": `${siteUrl}/#localbusiness`,
        name: companyProfile.legalName,
        url: siteUrl,
        image: `${siteUrl}/images/4.png`,
        logo: `${siteUrl}/android-chrome-192x192.png`,
        telephone: companyProfile.phoneSchema,
        email: companyProfile.email,
        description:
          "Engineering consultancy and EPC partner for solar consultation, rooftop solar installation, industrial HVAC, green cold storage, and thermal energy storage in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra.",
        parentOrganization: {
          "@id": `${siteUrl}/#organization`,
        },
        address: postalAddress,
        areaServed: companyProfile.serviceAreas.map((area) => ({
          "@type": "Place",
          name: `${area}, Maharashtra, India`,
        })),
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "09:00",
            closes: "17:00",
          },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Solar & Industrial Engineering Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Solar Consultation & Feasibility Assessment",
                url: `${siteUrl}/services/solar-epc`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Rooftop & Ground-Mounted Solar EPC Installation",
                url: `${siteUrl}/services/solar-epc`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "HVAC & Industrial Cooling Solutions",
                url: `${siteUrl}/services/hvac-solutions`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Solar-Integrated Green Cold Storage",
                url: `${siteUrl}/services/green-cold-storage`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Thermal Energy Storage Systems",
                url: `${siteUrl}/services/thermal-energy-storage`,
              },
            },
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: companyProfile.legalName,
        description:
          "Solar Consultation, Solar EPC Installation, HVAC & Green Cold Storage in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra",
        publisher: {
          "@id": `${siteUrl}/#organization`,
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="flex min-h-screen flex-col p-0 font-sans antialiased">
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${gaMeasurementId}');
          `}
        </Script>
        <SiteHeader />
        {children}
        <SiteFooter />
        <FloatingActions />
        <MobileTabNav />
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
