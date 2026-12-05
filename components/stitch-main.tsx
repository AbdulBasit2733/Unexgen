import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Cog,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Snowflake,
  Thermometer,
  Wind,
} from "lucide-react";
import { SectionReveal } from "./section-reveal";
import { ClientsMarquee } from "./clients-marquee";
import { SolarLab } from "./solar-lab";
import { HomepageHero } from "./homepage-hero";
import { ProjectsSection } from "./projects-section";
import { ApproachSection } from "./approach-section";
import { CommitmentsSection } from "./commitments-section";
import { FaqSection } from "./faq-section";
import { ReadinessSection } from "./readiness-section";
import { ManagedForm } from "./managed-form";
import { companyProfile, salesEmail, whatsapp } from "@/lib/contact";

const corePillars = [
  {
    title: "Industrial Manufacturing",
    headline: "Built with precision.",
    description:
      "Customized industrial equipment, fabrication and engineering solutions designed around specific project requirements.",
    surface: "bg-neutral-card text-dark-slate",
    titleColor: "text-primary",
    bodyColor: "text-dark-slate",
    href: "/services/hvac-solutions",
    span: "lg:col-span-7",
    icon: Cog,
  },
  {
    title: "HVAC & Industrial Cooling",
    headline: "Engineered for plant loads.",
    description:
      "Advanced HVAC systems, VRF commissioning, industrial ducting, ventilation, water chillers, oil chillers and heat pumps.",
    surface: "bg-deep-pine text-on-deep-pine",
    titleColor: "text-lime-accent",
    bodyColor: "text-mint-surface",
    href: "/services/hvac-solutions",
    span: "lg:col-span-5",
    icon: Wind,
  },
  {
    title: "Green Cold Storage",
    headline: "Protecting perishable produce.",
    description:
      "Solar-integrated cold storage, PUF insulated cold rooms and energy-efficient refrigeration solutions for agricultural and commercial applications.",
    surface: "bg-mint-surface text-on-mint-surface",
    titleColor: "text-primary",
    bodyColor: "text-dark-slate",
    href: "/services/green-cold-storage",
    span: "lg:col-span-5",
    icon: Snowflake,
  },
  {
    title: "Thermal Energy Storage",
    headline: "Making energy work smarter.",
    description:
      "Integrated thermal energy storage and heat exchange systems designed to improve industrial energy management.",
    surface: "bg-lime-accent text-on-lime-accent",
    titleColor: "text-primary",
    bodyColor: "text-dark-slate",
    href: "/services/thermal-energy-storage",
    span: "lg:col-span-7",
    icon: Thermometer,
  },
] as const;

const complementaryOfferings = [
  {
    title: "Solar EPC & Renewable Energy",
    summary:
      "Solar consultation, rooftop & ground-mounted solar installation, inverter integration and power infrastructure in Chhatrapati Sambhajinagar (Aurangabad) and across Maharashtra.",
    scope: "Commercial offering",
    cta: "Explore Solar EPC",
    href: "/services/solar-epc",
  },
  {
    title: "Engineering Consultancy",
    summary:
      "On-site solar and thermal feasibility assessment, system design, equipment selection and project planning before execution.",
    scope: "Commercial offering",
    cta: "Consult an engineer",
    href: "#contact",
  },
  {
    title: "Sustainable & Emerging Technologies",
    summary:
      "Exploring green hydrogen, wind energy, water treatment and waste-to-resource industrial systems.",
    scope: "R&D and emerging focus",
    cta: "Discuss R&D",
    href: "#contact",
  },
] as const;

const manufacturingSpecs = [
  {
    name: "Customized industrial solutions",
    detail: "Application-specific fabrication and assembly around plant footprints",
  },
  {
    name: "HVAC equipment solutions",
    detail: "VRF systems, air handling units, water chillers and oil chillers",
  },
  {
    name: "Industrial ducting & fabrication",
    detail: "Shop-fabricated GI and insulated duct runs built for site tolerances",
  },
  {
    name: "Refrigeration & cooling systems",
    detail: "PUF cold rooms, blast cooling and multi-zone cold chain equipment",
  },
  {
    name: "Thermal engineering",
    detail: "Heat exchangers and thermal energy storage integration",
  },
  {
    name: "System integration",
    detail: "Coordinated mechanical, electrical and solar commissioning",
  },
] as const;

const industries = [
  {
    name: "Industrial manufacturing",
    scope: "Custom fabrication, process chillers, oil cooling and shop-floor ventilation.",
  },
  {
    name: "Agriculture & horticulture",
    scope: "Solar-integrated green cold storage and post-harvest preservation chambers.",
  },
  {
    name: "Food processing",
    scope: "Hygienic temperature-controlled processing lines and thermal energy storage.",
  },
  {
    name: "Pharmaceutical industries",
    scope: "Precision HVAC, clean-room air handling and controlled cold-chain storage.",
  },
  {
    name: "Warehousing & logistics",
    scope: "High-volume industrial ventilation, PUF storage zones and rooftop solar EPC.",
  },
  {
    name: "Healthcare",
    scope: "Reliable VRF commissioning, chiller plants and medical-grade air distribution.",
  },
  {
    name: "Commercial infrastructure",
    scope: "Energy-focused HVAC architecture, solar power integration and consultancy.",
  },
] as const;

const teamMembers = [
  { name: "Musharraf Khan", role: "CEO" },
  { name: "Mukhtadeer Khan", role: "Team member" },
  { name: "Mojez Khan", role: "Team member" },
  { name: "Danish Khan", role: "Team member" },
] as const;

const engineeringUpdates = [
  {
    area: "HVAC & VRF Commissioning",
    summary:
      "Precision industrial ducting, water and oil chillers, and VRF commissioning engineered for demanding plant environments.",
    href: "/services/hvac-solutions",
    action: "View HVAC solutions",
  },
  {
    area: "Cold Storage Systems",
    summary:
      "PUF insulated cold rooms and solar-integrated refrigeration engineering for agricultural and commercial storage.",
    href: "/services/green-cold-storage",
    action: "View cold storage",
  },
  {
    area: "Solar EPC & Thermal Storage",
    summary:
      "Integrating industrial rooftop solar infrastructure with thermal energy storage and heat exchange systems.",
    href: "/services/solar-epc",
    action: "View Solar EPC",
  },
] as const;

export function StitchMain() {
  return (
    <>
      <HomepageHero />

      <SectionReveal
        id="solutions"
        data-scroll-state="service-showcase-transitions"
        className="py-16 lg:py-24 bg-surface"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <h2
              data-design-text-token="display-md"
              className="font-display text-display-md-mobile lg:text-display-md text-primary text-balance max-w-2xl"
            >
              We engineer every part of your industrial ecosystem.
            </h2>

            <a
              href="#contact"
              data-component-id="button-primary-forest"
              data-component-type="button"
              data-component-variant="primary"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary text-on-primary px-6 py-3 font-label text-label-lg transition-colors duration-state-change hover:bg-deep-pine w-fit shrink-0"
            >
              Request a Consultation
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">
            {corePillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className={`${pillar.span} h-full rounded-lg ${pillar.surface} p-6 md:p-8 flex flex-col justify-between gap-6`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Icon
                        size={22}
                        aria-hidden="true"
                        className={pillar.titleColor}
                      />
                      <h3
                        data-design-text-token="title-lg"
                        className={`font-title text-title-lg font-medium ${pillar.titleColor}`}
                      >
                        {pillar.title}
                      </h3>
                    </div>
                    <Link
                      href={pillar.href}
                      aria-label={`Explore ${pillar.title}`}
                      className={`inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-current/20 ${pillar.titleColor} transition-colors duration-state-change hover:bg-current/10`}
                    >
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="flex flex-col gap-2">
                    <p
                      data-design-text-token="headline-sm"
                      className={`font-headline text-headline-sm text-balance ${pillar.title === "HVAC & Industrial Cooling" ? "text-on-deep-pine" : "text-primary"}`}
                    >
                      {pillar.headline}
                    </p>
                    <p
                      data-design-text-token="body-sm"
                      className={`font-body text-body-sm ${pillar.bodyColor} text-pretty`}
                    >
                      {pillar.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="border-t border-outline-variant">
            {complementaryOfferings.map((item) => (
              <div
                key={item.title}
                className="grid grid-cols-1 lg:grid-cols-12 gap-4 py-6 border-b border-outline-variant items-baseline"
              >
                <div className="lg:col-span-4 flex flex-col gap-1">
                  <h3 className="font-title text-title-lg font-medium text-primary">
                    {item.title}
                  </h3>
                  <span className="font-label text-label-md text-on-surface-variant">
                    {item.scope}
                  </span>
                </div>
                <p className="lg:col-span-6 font-body text-body-md text-on-surface text-pretty">
                  {item.summary}
                </p>
                <div className="lg:col-span-2 lg:text-right">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 font-label text-label-md text-primary underline underline-offset-4 hover:text-deep-pine"
                  >
                    {item.cta}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      <SectionReveal
        id="manufacturing"
        data-scroll-state="manufacturing-exploded-view"
        className="py-16 lg:py-24 bg-neutral-card"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <h2
              data-design-text-token="display-md"
              className="font-display text-display-md-mobile lg:text-display-md text-primary text-balance"
            >
              Manufacturing and engineering built around site loads.
            </h2>

            <p
              data-design-text-token="body-lg"
              className="font-body text-body-lg text-on-surface-variant max-w-prose"
            >
              We combine practical engineering knowledge with industrial
              manufacturing and system integration to develop solutions around
              real operational requirements.
            </p>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 border-t border-outline-variant">
              {manufacturingSpecs.map((spec) => (
                <div
                  key={spec.name}
                  className="py-4 border-b border-outline-variant flex flex-col gap-1"
                >
                  <dt className="font-body text-body-md font-medium text-primary">
                    {spec.name}
                  </dt>
                  <dd className="font-body text-body-sm text-on-surface-variant">
                    {spec.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-lg overflow-hidden bg-surface border border-outline-variant">
              <img
                src="/images/hvac1.jpg"
                alt="3D exploded mechanical assembly of industrial HVAC chiller, heat exchanger, pump skid, and custom fabricated ducting"
                className="w-full h-80 lg:h-[460px] object-cover"
              />
            </div>
          </div>
        </div>
      </SectionReveal>

      <SectionReveal id="industries" className="py-16 lg:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2
              data-design-text-token="display-md"
              className="font-display text-display-md-mobile lg:text-display-md text-primary text-balance"
            >
              Industries engineered for real-world challenges.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant max-w-md">
              Seven industrial and commercial sectors supported across
              fabrication, cooling, and solar power.
            </p>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 border-t border-outline-variant list-none p-0 m-0">
            {industries.map((sector, index) => (
              <li
                key={sector.name}
                className={`py-6 border-b border-outline-variant flex flex-col gap-2 ${index === industries.length - 1 ? "sm:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-3 lg:gap-8 lg:items-baseline" : ""}`}
              >
                <h3 className="font-title text-title-lg font-medium text-primary">
                  <span className="font-label text-label-md text-on-surface-variant tabular-nums mr-2">
                    0{index + 1}.
                  </span>
                  {sector.name}
                </h3>
                <p
                  className={`font-body text-body-sm text-on-surface-variant ${index === industries.length - 1 ? "lg:col-span-2" : ""}`}
                >
                  {sector.scope}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </SectionReveal>

      <SectionReveal className="py-6 bg-surface border-y border-outline-variant overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-wrap items-center justify-between gap-4 text-dark-slate">
          <span className="font-body text-body-md font-medium">
            Industrial Manufacturing
          </span>
          <span
            className="font-body text-body-md font-medium sm:border-l sm:border-outline-variant sm:pl-6"
          >
            HVAC &amp; Chiller Systems
          </span>
          <span
            className="font-body text-body-md font-medium sm:border-l sm:border-outline-variant sm:pl-6"
          >
            20 MT Green Cold Storage
          </span>
          <span
            className="font-body text-body-md font-medium sm:border-l sm:border-outline-variant sm:pl-6"
          >
            Solar EPC &amp; Thermal Storage
          </span>
        </div>
      </SectionReveal>

      <ProjectsSection />

      <SectionReveal id="clients" className="py-16 lg:py-20 bg-neutral-card">
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2
              data-design-text-token="headline-lg"
              className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary text-balance"
            >
              Trusted by industrial and engineering leaders.
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Client organizations across manufacturing and cold-chain operations.
            </p>
          </div>

          <ClientsMarquee />
        </div>
      </SectionReveal>

      <ApproachSection />

      <CommitmentsSection />

      <SolarLab />

      <SectionReveal id="about" className="py-16 lg:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <h2
                data-design-text-token="display-md"
                className="font-display text-display-md-mobile lg:text-display-md text-primary text-balance"
              >
                Built on engineering, driven by practical execution.
              </h2>

              <p
                data-design-text-token="body-lg"
                className="font-body text-body-lg text-on-surface max-w-prose"
              >
                Unexgen Technology Pvt. Ltd. is an industrial engineering and
                green technology company based in Chhatrapati Sambhajinagar,
                Maharashtra. Established in November 2025, our focus combines
                industrial manufacturing, engineering consultancy, HVAC systems,
                cold storage, thermal energy storage and renewable energy
                solutions to address modern industrial challenges.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 mt-4 border-t border-outline-variant">
                <div className="flex flex-col gap-2">
                  <h3
                    data-design-text-token="title-lg"
                    className="font-title text-title-lg text-primary"
                  >
                    Our vision
                  </h3>
                  <p
                    data-design-text-token="body-md"
                    className="font-body text-body-md text-on-surface"
                  >
                    To advance industrial engineering through innovative,
                    efficient and responsible technologies.
                  </p>
                </div>

                <div className="flex flex-col gap-2">
                  <h3
                    data-design-text-token="title-lg"
                    className="font-title text-title-lg text-primary"
                  >
                    Our mission
                  </h3>
                  <p
                    data-design-text-token="body-md"
                    className="font-body text-body-md text-on-surface"
                  >
                    To deliver practical engineering solutions through
                    manufacturing, technical consultancy and integrated system
                    design.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-lg bg-neutral-card overflow-hidden flex flex-col border border-outline-variant">
              <img
                src="/images/1.png"
                alt="Unexgen Technology Pvt. Ltd. industrial manufacturing facility"
                className="w-full h-56 object-cover bg-surface"
              />

              <div className="p-6 md:p-8">
                <h3 className="font-title text-title-lg text-primary mb-4">
                  Company profile
                </h3>
                <dl className="divide-y divide-outline-variant border-t border-outline-variant">
                  <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="font-body text-body-sm text-on-surface-variant">
                      Organization
                    </dt>
                    <dd className="font-body text-body-md font-medium text-primary sm:text-right">
                      Unexgen Technology Pvt. Ltd.
                    </dd>
                  </div>
                  <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="font-body text-body-sm text-on-surface-variant">
                      Established
                    </dt>
                    <dd className="font-body text-body-md text-dark-slate sm:text-right">
                      November 2025
                    </dd>
                  </div>
                  <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="font-body text-body-sm text-on-surface-variant">
                      Location
                    </dt>
                    <dd className="font-body text-body-md text-dark-slate sm:text-right">
                      Chhatrapati Sambhajinagar (Aurangabad), Maharashtra, India
                    </dd>
                  </div>
                  <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="font-body text-body-sm text-on-surface-variant">
                      Tagline
                    </dt>
                    <dd className="font-body text-body-md font-medium text-primary sm:text-right">
                      Engineering the Next Generation of Industry.
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      <SectionReveal
        id="team"
        aria-labelledby="team-title"
        className="py-16 lg:py-24 bg-sage-surface"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-sm">
            <h2
              id="team-title"
              className="font-display text-display-md-mobile lg:text-display-md text-primary text-balance"
            >
              Our team: engineering minds, working together.
            </h2>
            <p className="font-body text-body-lg text-on-surface">
              Meet the people leading Unexgen’s work across industrial
              engineering and integrated energy solutions.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member) => (
              <article
                key={member.name}
                className="overflow-hidden rounded-lg bg-surface border border-outline-variant"
              >
                <div
                  className="team-portrait-placeholder"
                  aria-label={`Portrait placeholder for ${member.name}`}
                >
                  <span aria-hidden="true">
                    {member.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                  </span>
                  <span className="team-portrait-label">
                    Portrait to be provided
                  </span>
                </div>
                <div className="flex min-h-24 flex-col justify-center gap-1 p-5">
                  <h3 className="font-title text-title-lg font-medium text-primary">
                    {member.name}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {member.role}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </SectionReveal>

      <SectionReveal id="updates" className="py-16 lg:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <h2
                data-design-text-token="headline-lg"
                className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary"
              >
                Engineering beyond the drawing board.
              </h2>

              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-on-surface-variant"
              >
                Updates across industrial manufacturing, HVAC &amp; VRF
                commissioning, cold storage systems, and solar EPC engineering.
              </p>
            </div>

            <div className="flex items-center gap-gutter-sm">
              <a
                href="https://unexgentechnology.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-outline-variant bg-surface px-4 py-2 font-label text-label-md text-dark-slate hover:bg-sage-surface transition-colors duration-state-change"
              >
                <Globe size={16} aria-hidden="true" className="text-primary" />
                <span>Website</span>
              </a>

              <a
                href={whatsapp()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-outline-variant bg-surface px-4 py-2 font-label text-label-md text-dark-slate hover:bg-sage-surface transition-colors duration-state-change"
              >
                <MessageCircle
                  size={16}
                  aria-hidden="true"
                  className="text-primary"
                />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div
            id="social-feed"
            className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-outline-variant pt-8"
          >
            {engineeringUpdates.map((item) => (
              <article
                key={item.area}
                className="flex flex-col justify-between gap-5 border-b border-outline-variant pb-6 md:border-b-0 md:pb-0"
              >
                <div className="flex flex-col gap-2">
                  <h3 className="font-title text-title-lg font-medium text-primary">
                    {item.area}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface">
                    {item.summary}
                  </p>
                </div>
                <Link
                  href={item.href}
                  className="inline-flex w-fit items-center gap-1.5 font-label text-label-md text-primary underline underline-offset-4 hover:text-deep-pine"
                >
                  {item.action}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </SectionReveal>

      <FaqSection />

      <ReadinessSection />

      <SectionReveal
        id="newsletter"
        className="py-16 lg:py-20 bg-dark-slate text-on-dark-slate"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-sm">
            <h2
              data-design-text-token="headline-lg"
              className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-dark-slate"
            >
              Technical briefings on industrial engineering
            </h2>

            <p
              data-design-text-token="body-md"
              className="font-body text-body-md text-mint-surface max-w-prose"
            >
              Engineering insights on HVAC systems, green cold storage, thermal
              energy management, and industrial solar infrastructure.
            </p>
          </div>

          <ManagedForm
            kind="newsletter"
            id="newsletter-form"
            className="lg:col-span-6 flex flex-col sm:flex-row items-stretch sm:items-end gap-gutter-sm"
          >
            <label
              data-component-id="input-field-icon"
              data-component-type="input-field"
              data-component-variant="with-icon"
              className="flex-1 flex flex-col gap-gutter-xs"
            >
              <span
                data-design-text-token="label-md"
                className="font-label text-label-md text-on-dark-slate"
              >
                Work Email
              </span>

              <input
                type="email"
                id="newsletter-email"
                name="Work email"
                autoComplete="email"
                required
                placeholder="name@company.in"
                className="w-full min-h-[46px] rounded-lg border border-outline bg-dark-slate px-4 py-3 font-body text-body-md text-on-dark-slate placeholder:text-outline focus:border-lime-accent focus:ring-lime-accent"
              />
            </label>

            <button
              type="submit"
              data-component-id="button-primary"
              data-component-type="button"
              data-component-variant="primary"
              className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-lime-accent text-on-lime-accent px-6 py-3 font-label text-label-lg transition-colors duration-state-change hover:bg-mint-surface shrink-0"
            >
              Subscribe
            </button>
          </ManagedForm>
        </div>
      </SectionReveal>

      <SectionReveal id="contact" className="py-16 lg:py-24 bg-sage-surface">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="rounded-lg bg-surface overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch border border-outline-variant">
            <div className="lg:col-span-5 bg-deep-pine text-on-deep-pine flex flex-col justify-between">
              <img
                src="/images/3.png"
                alt="Unexgen Technology modern office contact hub and engineering consultation desk"
                className="w-full h-64 lg:h-72 object-cover bg-surface"
              />

              <div className="p-6 md:p-8 flex flex-col gap-gutter-md flex-1 justify-between">
                <h3
                  data-design-text-token="headline-sm"
                  className="font-headline text-headline-sm text-on-deep-pine"
                >
                  Direct engineering desk: Unexgen Technology Pvt. Ltd.
                </h3>

                <div className="flex flex-col gap-3">
                  <div className="flex items-start gap-3">
                    <Phone
                      size={18}
                      aria-hidden="true"
                      className="text-lime-accent shrink-0 mt-0.5"
                    />

                    <div className="flex flex-col">
                      <span
                        data-design-text-token="label-md"
                        className="font-label text-label-md text-mint-surface"
                      >
                        Phone
                      </span>

                      <a
                        href={companyProfile.phoneHref}
                        data-design-text-token="body-sm"
                        className="font-body text-body-sm text-on-deep-pine hover:text-lime-accent"
                      >
                        {companyProfile.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MessageCircle
                      size={18}
                      aria-hidden="true"
                      className="text-lime-accent shrink-0 mt-0.5"
                    />

                    <div className="flex flex-col">
                      <span
                        data-design-text-token="label-md"
                        className="font-label text-label-md text-mint-surface"
                      >
                        WhatsApp
                      </span>

                      <a
                        href={whatsapp()}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-design-text-token="body-sm"
                        className="font-body text-body-sm text-on-deep-pine hover:text-lime-accent"
                      >
                        {companyProfile.whatsappDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail
                      size={18}
                      aria-hidden="true"
                      className="text-lime-accent shrink-0 mt-0.5"
                    />

                    <div className="flex flex-col">
                      <span
                        data-design-text-token="label-md"
                        className="font-label text-label-md text-mint-surface"
                      >
                        Email
                      </span>

                      <a
                        href={"mailto:" + salesEmail}
                        data-design-text-token="body-sm"
                        className="font-body text-body-sm text-on-deep-pine hover:text-lime-accent break-all"
                      >
                        {salesEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin
                      size={18}
                      aria-hidden="true"
                      className="text-lime-accent shrink-0 mt-0.5"
                    />

                    <div className="flex flex-col">
                      <span
                        data-design-text-token="label-md"
                        className="font-label text-label-md text-mint-surface"
                      >
                        Location
                      </span>

                      <span
                        data-design-text-token="body-sm"
                        className="font-body text-body-sm text-on-deep-pine"
                      >
                        {companyProfile.address.fullLine}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock
                      size={18}
                      aria-hidden="true"
                      className="text-lime-accent shrink-0 mt-0.5"
                    />

                    <div className="flex flex-col">
                      <span
                        data-design-text-token="label-md"
                        className="font-label text-label-md text-mint-surface"
                      >
                        Business hours
                      </span>

                      <span
                        data-design-text-token="body-sm"
                        className="font-body text-body-sm text-on-deep-pine"
                      >
                        {companyProfile.hoursDisplay}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 p-6 md:px-12 pt-12 flex flex-col gap-gutter-lg justify-center">
              <div className="flex flex-col gap-gutter-xs">
                <h2
                  data-design-text-token="display-md"
                  className="font-display text-display-md-mobile lg:text-display-md text-primary text-balance"
                >
                  Let&apos;s Engineer Your Next Project.
                </h2>

                <p
                  data-design-text-token="body-md"
                  className="font-body text-body-md text-on-surface-variant max-w-prose"
                >
                  Discuss your technical requirements with our engineering team
                  and discover the right industrial solution for your business.
                </p>
              </div>

              <ManagedForm
                kind="contact"
                id="contact-form"
                className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"
              >
                <label
                  data-component-id="input-field-text"
                  data-component-type="input-field"
                  data-component-variant="text"
                  className="flex flex-col gap-gutter-xs"
                >
                  <span
                    data-design-text-token="label-md"
                    className="font-label text-label-md text-dark-slate"
                  >
                    Full Name
                  </span>

                  <input
                    type="text"
                    id="contact-name"
                    name="Full name"
                    autoComplete="name"
                    required
                    placeholder="Rajesh Kulkarni"
                    className="rounded-lg border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-primary"
                  />
                </label>

                <label
                  data-component-id="input-field-text"
                  data-component-type="input-field"
                  data-component-variant="text"
                  className="flex flex-col gap-gutter-xs"
                >
                  <span
                    data-design-text-token="label-md"
                    className="font-label text-label-md text-dark-slate"
                  >
                    Company Name
                  </span>

                  <input
                    type="text"
                    id="contact-company"
                    name="Company"
                    autoComplete="organization"
                    required
                    placeholder="Organization or Plant Name"
                    className="rounded-lg border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-primary"
                  />
                </label>

                <label
                  data-component-id="input-field-text"
                  data-component-type="input-field"
                  data-component-variant="text"
                  className="flex flex-col gap-gutter-xs"
                >
                  <span
                    data-design-text-token="label-md"
                    className="font-label text-label-md text-dark-slate"
                  >
                    Email Address
                  </span>

                  <input
                    type="email"
                    id="contact-email"
                    name="Email"
                    autoComplete="email"
                    required
                    placeholder="name@company.in"
                    className="rounded-lg border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-primary"
                  />
                </label>

                <label
                  data-component-id="input-field-text"
                  data-component-type="input-field"
                  data-component-variant="text"
                  className="flex flex-col gap-gutter-xs"
                >
                  <span
                    data-design-text-token="label-md"
                    className="font-label text-label-md text-dark-slate"
                  >
                    Phone Number
                  </span>

                  <input
                    type="tel"
                    id="contact-phone"
                    name="Phone"
                    autoComplete="tel"
                    placeholder="+91 98XXX XXXXX"
                    className="rounded-lg border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-primary"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span
                    data-design-text-token="label-md"
                    className="font-label text-label-md text-dark-slate"
                  >
                    Industry
                  </span>

                  <select
                    id="contact-industry"
                    name="Industry"
                    className="rounded-lg border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface focus:border-primary focus:ring-primary"
                  >
                    <option value="Industrial Manufacturing">
                      Industrial Manufacturing
                    </option>
                    <option value="Agriculture & Horticulture">
                      Agriculture &amp; Horticulture
                    </option>
                    <option value="Food Processing">Food Processing</option>
                    <option value="Pharmaceutical Industries">
                      Pharmaceutical Industries
                    </option>
                    <option value="Warehousing & Logistics">
                      Warehousing &amp; Logistics
                    </option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Commercial Infrastructure">
                      Commercial Infrastructure
                    </option>
                  </select>
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span
                    data-design-text-token="label-md"
                    className="font-label text-label-md text-dark-slate"
                  >
                    Required Service
                  </span>

                  <select
                    id="contact-service"
                    name="Required service"
                    className="rounded-lg border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface focus:border-primary focus:ring-primary"
                  >
                    <option value="Industrial Manufacturing">
                      Industrial Manufacturing
                    </option>
                    <option value="HVAC & Industrial Cooling">
                      HVAC &amp; Industrial Cooling
                    </option>
                    <option value="Green Cold Storage">
                      Green Cold Storage
                    </option>
                    <option value="Thermal Energy Storage">
                      Thermal Energy Storage
                    </option>
                    <option value="Solar EPC & Renewable Energy">
                      Solar EPC &amp; Renewable Energy
                    </option>
                    <option value="Engineering Consultancy">
                      Engineering Consultancy
                    </option>
                  </select>
                </label>

                <label
                  data-component-id="input-field-text"
                  data-component-type="input-field"
                  data-component-variant="text"
                  className="sm:col-span-2 flex flex-col gap-gutter-xs"
                >
                  <span
                    data-design-text-token="label-md"
                    className="font-label text-label-md text-dark-slate"
                  >
                    Project Location
                  </span>

                  <input
                    type="text"
                    id="contact-location"
                    name="Project location"
                    placeholder="City, Industrial Area / MIDC, State"
                    className="rounded-lg border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-primary"
                  />
                </label>

                <label className="sm:col-span-2 flex flex-col gap-gutter-xs">
                  <span
                    data-design-text-token="label-md"
                    className="font-label text-label-md text-dark-slate"
                  >
                    Project Requirements
                  </span>

                  <textarea
                    id="contact-message"
                    name="Project requirements"
                    rows={3}
                    placeholder="Describe capacity, dimensions, cooling load, or technical specifications..."
                    className="rounded-lg border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-primary"
                  ></textarea>
                </label>

                <div className="sm:col-span-2 flex flex-wrap items-center gap-gutter-sm pt-2">
                  <button
                    type="submit"
                    data-component-id="button-primary-forest"
                    data-component-type="button"
                    data-component-variant="primary"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-primary text-on-primary px-6 py-3 font-label text-label-lg transition-colors duration-state-change hover:bg-deep-pine"
                  >
                    Request a Consultation
                  </button>

                  <a
                    href={whatsapp()}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-component-id="button-secondary"
                    data-component-type="button"
                    data-component-variant="secondary"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-surface-variant text-on-surface-variant px-6 py-3 font-label text-label-lg transition-colors duration-state-change hover:bg-mint-surface"
                  >
                    Connect on WhatsApp
                  </a>
                </div>
              </ManagedForm>
            </div>
          </div>
        </div>
      </SectionReveal>
    </>
  );
}
