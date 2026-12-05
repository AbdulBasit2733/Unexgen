import Image from "next/image";
import Link from "next/link";
import {
  companyProfile,
  salesEmail,
  socialLinks,
  whatsapp,
} from "@/lib/contact";

const groups = [
  {
    title: "Company",
    links: [
      ["Home", "#home"],
      ["Projects", "#projects"],
      ["Our Approach", "#approach"],
      ["About Us", "#about"],
      ["Our Team", "#team"],
    ],
  },
  {
    title: "Engineering Solutions",
    links: [
      ["Industrial Manufacturing", "/#solutions"],
      ["HVAC & Industrial Cooling", "/services/hvac-solutions"],
      ["Green Cold Storage", "/services/green-cold-storage"],
      ["Thermal Energy Storage", "/services/thermal-energy-storage"],
      ["Solar Consultation & Installation", "/services/solar-epc"],
    ],
  },
  {
    title: "Engineering Lab",
    links: [
      ["Manufacturing Capabilities", "#manufacturing"],
      ["Industries We Serve", "#industries"],
      ["3D Facility Configurator", "#engineering-lab"],
      ["Technical FAQs", "#faq"],
    ],
  },
];

function SocialIcon({ name }: { name: (typeof socialLinks)[number]["name"] }) {
  if (name === "LinkedIn") {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }
  if (name === "Instagram") {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-deep-pine pb-10 pt-16 text-on-deep-pine">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-gutter-xl px-5 md:px-8">
        <div className="flex flex-col items-center justify-between gap-gutter-lg border-b border-primary pb-12 md:flex-row">
          <h2 className="font-headline text-headline-sm">
            Engineering the Next Generation of Industry.
          </h2>
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center rounded-full bg-lime-accent px-6 py-3 font-label text-label-lg text-on-lime-accent transition-colors duration-state-change hover:bg-mint-surface"
          >
            Request a Consultation
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-gutter-xl py-4 sm:grid-cols-2 lg:grid-cols-5">
          <div className="flex flex-col gap-gutter-md">
            <Link
              href="/#home"
              className="inline-flex w-fit items-center gap-3"
            >
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-surface p-1">
                <Image
                  src="/logo-white-bg.png"
                  alt=""
                  width={28}
                  height={28}
                  aria-hidden="true"
                  className="size-7 object-contain brightness-0"
                />
              </span>
              <span className="font-body text-body-lg font-semibold">
                Unexgen Technology
              </span>
            </Link>
            <p className="font-body text-body-sm text-mint-surface">
              Industrial manufacturing, engineering consultancy, advanced
              cooling and sustainable energy solutions.
            </p>
            <div className="flex items-center gap-2" aria-label="Social media">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex size-11 items-center justify-center rounded-lg border border-primary bg-dark-slate text-mint-surface transition-colors duration-state-change hover:border-lime-accent hover:text-lime-accent"
                >
                  <SocialIcon name={social.name} />
                </a>
              ))}
            </div>
            <Link
              href="/#contact"
              className="inline-flex w-fit items-center justify-center rounded-full bg-surface px-5 py-2 font-label text-label-md text-dark-slate transition-colors duration-state-change hover:bg-lime-accent"
            >
              Project Enquiry
            </Link>
          </div>

          {groups.map((group) => (
            <div key={group.title} className="flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-lg">{group.title}</h3>
              {group.links.map(([label, href]) => (
                <Link
                  key={label}
                  href={href.startsWith("/") ? href : "/" + href}
                  className="font-body text-body-sm text-mint-surface hover:text-lime-accent"
                >
                  {label}
                </Link>
              ))}
            </div>
          ))}

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-lg">Contact Details</h3>
            <a
              href={companyProfile.phoneHref}
              className="font-body text-body-sm text-mint-surface hover:text-lime-accent"
            >
              {companyProfile.phoneDisplay}
            </a>
            <a
              href={whatsapp()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-body-sm text-mint-surface hover:text-lime-accent"
            >
              WhatsApp: {companyProfile.whatsappDisplay}
            </a>
            <a
              href={"mailto:" + salesEmail}
              className="break-all font-body text-body-sm text-mint-surface hover:text-lime-accent"
            >
              {salesEmail}
            </a>
            <span className="font-body text-body-sm text-mint-surface">
              {companyProfile.address.shortLine}
            </span>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-gutter-md border-t border-primary pt-8 text-mint-surface sm:flex-row">
          <span className="font-body text-body-sm">
            © 2026 {companyProfile.legalName}
          </span>
          <span className="font-body text-body-sm">
            {companyProfile.address.localityDisplay},{" "}
            {companyProfile.address.region}, {companyProfile.address.countryName}
          </span>
        </div>
      </div>
    </footer>
  );
}
