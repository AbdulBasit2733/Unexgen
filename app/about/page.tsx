import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { companyProfile as company, siteUrl } from "@/lib/contact";
import { ServiceCards } from "@/components/service-cards";
import { solarSolutions as solutions, solutionPath } from "@/lib/solar";
import styles from "./about.module.css";

const title = "About Unexgen Technology Pvt. Ltd.";
const description =
  "Meet the solar engineering team in Chhatrapati Sambhajinagar, Maharashtra, and see how we plan and install residential, commercial and industrial rooftop solar.";
const social = { title, description, images: ["/images/about.webp"] };
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/about" },
  openGraph: { ...social, url: "/about", type: "website", locale: "en_IN" },
  twitter: { ...social, card: "summary_large_image" },
};

const stages = [
  [
    "Understand the demand",
    "We look at your bills and ask when you use the most power. A family that comes home in the evening and a factory running a day shift need different plans.",
  ],
  [
    "Walk the roof",
    "We check the available area, shade and access. A water tank can cast a long shadow, and maintenance crews still need room to reach rooftop equipment.",
  ],
  [
    "Design and install",
    "We plan the panel layout, select equipment and coordinate installation around the way you use your building.",
  ],
  [
    "Test and hand over",
    "We check the system before switch-on and show you where to read generation figures so you can follow its output.",
  ],
];

export default function About() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: title,
            url: siteUrl + "/about",
            mainEntity: { "@id": siteUrl + "/#organization" },
          }),
        }}
      />
      <div className={styles.cover}>
        <Image
          priority
          fill
          sizes="100vw"
          src="/images/about.webp"
          alt="Illustration of two engineers overlooking rooftop solar panels at sunset"
        />
        <div className={"wrap " + styles.hero}>
          <p className="label">About Unexgen</p>
          <h1>
            The people
            <br />
            behind the
            <br />
            panels<em>.</em>
          </h1>
          <a className="link" href="#company">
            Get to know us <ArrowDown />
          </a>
        </div>
      </div>
      <section id="company">
        <div className={"wrap " + styles.story} data-reveal="">
          <div>
            <p className="label">Who we are</p>
            <h2>
              Solar engineering in Maharashtra<em>.</em>
            </h2>
          </div>
          <div>
            <p>
              {company.legalName} designs and installs rooftop solar for homes,
              businesses and industrial facilities.
            </p>
            <p>
              Our team works from Chikalthana MIDC in{" "}
              {company.address.localityDisplay}. We handle engineering,
              procurement and construction, from the first roof survey through
              commissioning.
            </p>
            <a
              className="link"
              href={
                "https://maps.google.com/?q=" +
                encodeURIComponent(company.address.fullLine)
              }
            >
              <MapPin />
              Find our office <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>
      <section className={styles.process}>
        <div className={"wrap " + styles.steps}>
          <div>
            <p className="label">How we work</p>
            <h2>
              From survey to switch-on<em>.</em>
            </h2>
            <Image
              data-reveal=""
              src="/images/engineers.webp"
              alt="Illustration of engineers checking the layout of a rooftop installation"
              width={900}
              height={600}
              sizes="(max-width:800px) 92vw, 44vw"
            />
          </div>
          <ol>
            {stages.map(([name, copy], i) => (
              <li key={name} data-reveal="">
                <span aria-hidden="true">0{i + 1}</span>
                <div>
                  <h3>{name}</h3>
                  <p>{copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section>
        <div className="wrap">
          <p className="label">Our solutions</p>
          <h2>
            Solar for your roof<em>.</em>
          </h2>
          <div className={styles.roofs}>
            {solutions.map((s) => (
              <Link key={s.slug} href={solutionPath(s)} data-reveal="">
                <Image
                  fill
                  sizes="(max-width: 740px) 92vw, 30vw"
                  src={"/images/" + s.image + ".webp"}
                  alt=""
                />
                <span>
                  {s.type}
                  <ArrowUpRight />
                </span>
              </Link>
            ))}
          </div>
          <small>
            Illustrative views of solar installations and engineering work.
          </small>
        </div>
      </section>
      <ServiceCards />
      <section className={styles.contact}>
        <div className="wrap">
          <h2>
            Tell us about your project<em>.</em>
          </h2>
          <Link className="pill" href="/#contact">
            Request a quote <ArrowUpRight />
          </Link>
        </div>
      </section>
    </main>
  );
}
