import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { services, products, quotePath, servicePath } from "@/lib/catalogue";
import { companyProfile, siteUrl } from "@/lib/contact";
import { ProductGallery } from "@/components/product-gallery";
import { Calculator } from "@/components/calculator";
import { BentoGrid } from "@/components/ui/bento-grid";
import { SpotlightCard } from "@/components/ui/spotlight-card";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

async function selected(params: Props["params"]) {
  const { slug } = await params;
  return services.find((s) => s.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = await selected(params);
  const title = s.seoTitle;
  const canonicalPath = servicePath(s);
  return {
    title,
    description: s.seoDescription,
    keywords: [...s.keywords],
    alternates: { canonical: canonicalPath },
    openGraph: {
      title: `${title} | ${companyProfile.shortName}`,
      description: s.seoDescription,
      url: `${siteUrl}${canonicalPath}`,
      locale: "en_IN",
      type: "website",
      images: ["/images/" + s.image],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${companyProfile.shortName}`,
      description: s.seoDescription,
      images: ["/images/" + s.image],
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const s = await selected(params);
  const items = products.filter((p) => p.service === s.slug);
  const canonicalUrl = `${siteUrl}${servicePath(s)}`;

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${canonicalUrl}#service`,
        name: s.name,
        serviceType: s.name,
        description: s.seoDescription,
        url: canonicalUrl,
        provider: {
          "@id": `${siteUrl}/#localbusiness`,
        },
        areaServed: companyProfile.serviceAreas.map((area) => ({
          "@type": "Place",
          name: `${area}, Maharashtra, India`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: s.name,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <Link className="textlink mb-2" href="/#solutions">
              <ArrowLeft size={16} aria-hidden="true" /> All services
            </Link>
            <h1>{s.name}</h1>
            <p>{s.seoDescription}</p>
            <div className="actions">
              <Link className="cta" href={quotePath(s.slug)}>
                Request a quote <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              {s.calculator && (
                <a className="textlink" href="#calculator">
                  Open calculator <ArrowDown size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
          <div className="hero-photo">
            <Image
              src={"/images/" + s.image}
              fill
              priority
              sizes="(min-width:960px) 50vw, 100vw"
              alt={s.name + " equipment"}
            />
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="section-head">
            <div className="section-head-copy">
              <h2>Applications</h2>
            </div>
            {(s.calculator === "cold" || s.calculator === null) && (
              <Link className="textlink" href="/#projects">
                View the 20 MT cold storage project{" "}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            )}
          </div>

          <div className="bento-12">
            {s.applications.map((a, idx) => (
              <SpotlightCard
                key={a}
                variant={idx === 0 ? "dark" : "light"}
                className="col-span-12 md:col-span-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="bento-icon">
                    <CheckCircle2 size={19} aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold opacity-70 tabular-nums">
                    0{idx + 1}
                  </span>
                </div>
                <h3>{a}</h3>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {s.calculator && <Calculator kind={s.calculator} name={s.name} />}

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div className="section-head-copy">
              <h2>
                Consultation &amp; installation in{" "}
                {companyProfile.address.localityDisplay}
              </h2>
              <p>
                Engineered and supported from {companyProfile.address.shortLine}.
              </p>
            </div>
            <Link className="textlink" href={quotePath(s.slug)}>
              Schedule a site consultation{" "}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-3 list-none p-0 m-0">
            {s.localHighlights.map((highlight) => (
              <li
                key={highlight}
                className="rounded-lg border border-outline-variant bg-surface p-5 font-body text-body-sm text-on-surface"
              >
                {highlight}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {items.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <div className="section-head-copy">
                <h2>Related products</h2>
              </div>
            </div>
            <BentoGrid>
              {items.map((p) => (
                <ProductGallery
                  product={p}
                  key={p.title}
                  className="md:col-span-8 lg:col-span-6"
                />
              ))}
            </BentoGrid>
          </div>
        </section>
      )}
    </main>
  );
}
