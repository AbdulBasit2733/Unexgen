"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { ClientsMarquee } from "@/components/clients-marquee";
import type {
  EngineeringLabSceneProps,
  LabConfiguration,
  LabView,
} from "@/components/engineering-lab-scene";
import { useRef, type RefObject } from "react";
import { ScrollFacilityHero } from "@/components/scroll-facility-hero";

const EngineeringLabScene = dynamic<EngineeringLabSceneProps>(
  () =>
    import("@/components/engineering-lab-scene").then(
      (module) => module.EngineeringLabScene,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="relative flex h-72 items-center justify-center overflow-hidden rounded-lg bg-deep-pine text-on-deep-pine sm:h-96 lg:h-[420px]">
        <Image
          src="/images/4.png"
          alt=""
          width={1200}
          height={630}
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <span className="relative rounded-full bg-deep-pine/90 px-4 py-2 font-label text-label-md">
          Loading interactive modelâ€¦
        </span>
      </div>
    ),
  },
);

type StitchMainProps = {
  labConfiguration: LabConfiguration;
  labView: LabView;
  commitmentsRef: RefObject<HTMLElement | null>;
};

export function StitchMain({
  labConfiguration,
  labView,
  commitmentsRef,
}: StitchMainProps) {
  const heroRef = useRef<HTMLElement>(null);
  return (
    <>
      <section
        ref={heroRef}
        id="home"
        data-scroll-state="hero-facility-intro"
        className="hero-scroll-track relative overflow-hidden bg-neutral-card"
      >
        <div className="hero-scroll-content max-w-7xl mx-auto px-5 md:px-8 py-4 sm:py-5 md:py-12 lg:py-14">
          {/* Hero narrative and interactive scene share the pinned story layout. */}
          <ScrollFacilityHero targetRef={heroRef} />
        </div>
      </section>

      <section
        id="solutions"
        data-scroll-state="service-showcase-transitions"
        className="py-16 lg:py-24 bg-surface"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs max-w-prose">
              <span
                data-design-text-token="label-md"
                className="font-label text-label-md text-primary tracking-wider uppercase"
              >
                WHAT WE DO
              </span>

              <h2
                data-design-text-token="display-md"
                className="font-display text-display-md-mobile lg:text-display-md text-primary text-balance"
              >
                We engineer every part of your industrial ecosystem.
              </h2>
            </div>

            <a
              href="#contact"
              data-component-id="button-primary-forest"
              data-component-type="button"
              data-component-variant="primary"
              className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-6 py-3 font-label text-label-lg transition-colors duration-state-change hover:bg-deep-pine w-fit shrink-0"
            >
              <span data-design-text-token="label-lg">
                Request a Consultation
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
            <article
              data-component-id="card-pillar-neutral"
              data-component-type="card"
              data-component-variant="filled"
              className="h-full rounded-xl bg-neutral-card text-on-neutral-card p-gutter-xl flex flex-col justify-between gap-gutter-xl min-h-[340px]"
            >
              <div className="flex flex-col gap-gutter-md">
                <span
                  className="material-symbols-outlined text-headline-md text-primary"
                  aria-hidden="true"
                >
                  precision_manufacturing
                </span>

                <span
                  data-design-text-token="label-md"
                  className="font-label text-label-md text-primary"
                >
                  Industrial Manufacturing
                </span>

                <p
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-on-neutral-card text-pretty"
                >
                  Customized industrial equipment, fabrication and engineering
                  solutions designed around specific project requirements.
                </p>
              </div>

              <h3
                data-design-text-token="headline-sm"
                className="font-headline text-headline-sm text-primary text-balance"
              >
                Built with Precision.
              </h3>
            </article>

            <article
              data-component-id="card-pillar-pine"
              data-component-type="card"
              data-component-variant="filled"
              className="h-full rounded-xl bg-deep-pine text-on-deep-pine p-gutter-xl flex flex-col justify-between gap-gutter-xl min-h-[340px]"
            >
              <div className="flex flex-col gap-gutter-md">
                <span
                  className="material-symbols-outlined text-headline-md text-lime-accent"
                  aria-hidden="true"
                >
                  ac_unit
                </span>

                <span
                  data-design-text-token="label-md"
                  className="font-label text-label-md text-lime-accent"
                >
                  HVAC &amp; Industrial Cooling
                </span>

                <p
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-mint-surface text-pretty"
                >
                  Advanced HVAC systems, VRF commissioning, industrial ducting,
                  ventilation, water chillers, oil chillers and heat pumps.
                </p>
              </div>

              <h3
                data-design-text-token="headline-sm"
                className="font-headline text-headline-sm text-on-deep-pine text-balance"
              >
                Engineered for Performance.
              </h3>
            </article>

            <article
              data-component-id="card-pillar-mint"
              data-component-type="card"
              data-component-variant="filled"
              className="h-full rounded-xl bg-mint-surface text-on-mint-surface p-gutter-xl flex flex-col justify-between gap-gutter-xl min-h-[340px]"
            >
              <div className="flex flex-col gap-gutter-md">
                <span
                  className="material-symbols-outlined text-headline-md text-primary"
                  aria-hidden="true"
                >
                  severe_cold
                </span>

                <span
                  data-design-text-token="label-md"
                  className="font-label text-label-md text-primary"
                >
                  Green Cold Storage
                </span>

                <p
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-on-mint-surface text-pretty"
                >
                  Solar-integrated cold storage, PUF insulated cold rooms and
                  energy-efficient refrigeration solutions for agricultural and
                  commercial applications.
                </p>
              </div>

              <h3
                data-design-text-token="headline-sm"
                className="font-headline text-headline-sm text-primary text-balance"
              >
                Protecting What Matters.
              </h3>
            </article>

            <article
              data-component-id="card-pillar-lime"
              data-component-type="card"
              data-component-variant="filled"
              className="h-full rounded-xl bg-lime-accent text-on-lime-accent p-gutter-xl flex flex-col justify-between gap-gutter-xl min-h-[340px]"
            >
              <div className="flex flex-col gap-gutter-md">
                <span
                  className="material-symbols-outlined text-headline-md text-primary"
                  aria-hidden="true"
                >
                  thermostat
                </span>

                <span
                  data-design-text-token="label-md"
                  className="font-label text-label-md text-primary"
                >
                  Thermal Energy Storage
                </span>

                <p
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-on-lime-accent text-pretty"
                >
                  Integrated thermal energy storage and heat exchange systems
                  designed to improve industrial energy management.
                </p>
              </div>

              <h3
                data-design-text-token="headline-sm"
                className="font-headline text-headline-sm text-primary text-balance"
              >
                Making Energy Work Smarter.
              </h3>
            </article>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            <article
              data-component-id="card-product"
              data-component-type="card"
              data-component-variant="elevated"
              className="h-full rounded-xl bg-surface overflow-hidden flex flex-col justify-between"
            >
              <img
                src="/images/4.png"
                alt="Industrial rooftop solar PV arrays and renewable energy infrastructure"
                className="w-full h-56 object-cover"
              />

              <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1 justify-between">
                <div className="flex flex-col gap-gutter-xs">
                  <span
                    data-design-text-token="label-md"
                    className="font-label text-label-md text-primary"
                  >
                    Solar EPC &amp; Renewable Energy
                  </span>

                  <h3
                    data-design-text-token="title-lg"
                    className="font-title text-title-lg font-medium text-dark-slate"
                  >
                    Powering the Next Generation.
                  </h3>

                  <p
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-on-surface-variant"
                  >
                    Industrial and commercial solar EPC solutions, renewable
                    energy integration and sustainable power infrastructure.
                  </p>
                </div>

                <div className="pt-3 flex items-center justify-between">
                  <span
                    data-design-text-token="label-md"
                    className="font-label text-label-md text-primary"
                  >
                    Commercial Offering
                  </span>

                  <a
                    href="#contact"
                    data-design-text-token="label-md"
                    className="font-label text-label-md text-primary hover:underline"
                  >
                    Consult Engineer
                  </a>
                </div>
              </div>
            </article>

            <article
              data-component-id="card-product"
              data-component-type="card"
              data-component-variant="elevated"
              className="h-full rounded-xl bg-surface overflow-hidden flex flex-col justify-between"
            >
              <img
                src="/images/1.png"
                alt="Engineering team reviewing 3D CAD models and mechanical facility blueprints"
                className="w-full h-56 object-cover"
              />

              <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1 justify-between">
                <div className="flex flex-col gap-gutter-xs">
                  <span
                    data-design-text-token="label-md"
                    className="font-label text-label-md text-primary"
                  >
                    Engineering Consultancy
                  </span>

                  <h3
                    data-design-text-token="title-lg"
                    className="font-title text-title-lg font-medium text-dark-slate"
                  >
                    Engineering Before Execution.
                  </h3>

                  <p
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-on-surface-variant"
                  >
                    Technical feasibility assessment, system design, equipment
                    selection, project planning and engineering consultancy.
                  </p>
                </div>

                <div className="pt-3 flex items-center justify-between">
                  <span
                    data-design-text-token="label-md"
                    className="font-label text-label-md text-primary"
                  >
                    Commercial Offering
                  </span>

                  <a
                    href="#contact"
                    data-design-text-token="label-md"
                    className="font-label text-label-md text-primary hover:underline"
                  >
                    Consult Engineer
                  </a>
                </div>
              </div>
            </article>

            <article
              data-component-id="card-product"
              data-component-type="card"
              data-component-variant="elevated"
              className="h-full rounded-xl bg-surface overflow-hidden flex flex-col justify-between"
            >
              <img
                src="/images/hvac1.jpg"
                alt="Sustainable industrial technologies including wind energy, green hydrogen, water treatment, and solar-thermal systems"
                className="w-full h-56 object-cover"
              />

              <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1 justify-between">
                <div className="flex flex-col gap-gutter-xs">
                  <span
                    data-design-text-token="label-md"
                    className="font-label text-label-md text-primary"
                  >
                    Sustainable &amp; Emerging Technologies
                  </span>

                  <h3
                    data-design-text-token="title-lg"
                    className="font-title text-title-lg font-medium text-dark-slate"
                  >
                    Innovation Beyond Today.
                  </h3>

                  <p
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-on-surface-variant"
                  >
                    Exploring sustainable industrial technologies, green
                    hydrogen, wind energy, water treatment and waste-to-resource
                    opportunities.
                  </p>
                </div>

                <div className="pt-3 flex items-center justify-between">
                  <span
                    data-design-text-token="label-md"
                    className="inline-flex rounded-full bg-sage-surface px-2.5 py-0.5 font-label text-label-md text-deep-pine"
                  >
                    R&amp;D &amp; Emerging Focus
                  </span>

                  <a
                    href="#contact"
                    data-design-text-token="label-md"
                    className="font-label text-label-md text-primary hover:underline"
                  >
                    Discuss R&amp;D
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section
        id="manufacturing"
        data-scroll-state="manufacturing-exploded-view"
        className="py-16 lg:py-24 bg-neutral-card "
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span
                data-design-text-token="label-md"
                className="font-label text-label-md text-primary tracking-wider uppercase"
              >
                MANUFACTURING &amp; ENGINEERING
              </span>

              <h2
                data-design-text-token="display-md"
                className="font-display text-display-md-mobile lg:text-display-md text-primary text-balance"
              >
                Precision isn&apos;t an option. It&apos;s our approach.
              </h2>
            </div>

            <p
              data-design-text-token="body-lg"
              className="font-body text-body-lg text-on-surface-variant max-w-prose"
            >
              We combine practical engineering knowledge with industrial
              manufacturing and system integration to develop solutions around
              real operational requirements.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
              <div className="rounded-lg bg-surface p-4 flex items-center gap-3">
                <span
                  className="material-symbols-outlined text-title-lg text-primary"
                  aria-hidden="true"
                >
                  settings_suggest
                </span>

                <span
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm font-medium text-dark-slate"
                >
                  Customized industrial solutions
                </span>
              </div>

              <div className="rounded-lg bg-surface p-4 flex items-center gap-3">
                <span
                  className="material-symbols-outlined text-title-lg text-primary"
                  aria-hidden="true"
                >
                  hvac
                </span>

                <span
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm font-medium text-dark-slate"
                >
                  HVAC equipment solutions
                </span>
              </div>

              <div className="rounded-lg bg-surface p-4 flex items-center gap-3">
                <span
                  className="material-symbols-outlined text-title-lg text-primary"
                  aria-hidden="true"
                >
                  construction
                </span>

                <span
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm font-medium text-dark-slate"
                >
                  Industrial ducting &amp; fabrication
                </span>
              </div>

              <div className="rounded-lg bg-surface p-4 flex items-center gap-3">
                <span
                  className="material-symbols-outlined text-title-lg text-primary"
                  aria-hidden="true"
                >
                  kitchen
                </span>

                <span
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm font-medium text-dark-slate"
                >
                  Refrigeration &amp; cooling systems
                </span>
              </div>

              <div className="rounded-lg bg-surface p-4 flex items-center gap-3">
                <span
                  className="material-symbols-outlined text-title-lg text-primary"
                  aria-hidden="true"
                >
                  device_thermostat
                </span>

                <span
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm font-medium text-dark-slate"
                >
                  Thermal engineering
                </span>
              </div>

              <div className="rounded-lg bg-surface p-4 flex items-center gap-3">
                <span
                  className="material-symbols-outlined text-title-lg text-primary"
                  aria-hidden="true"
                >
                  hub
                </span>

                <span
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm font-medium text-dark-slate"
                >
                  System integration
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden bg-surface ">
              <img
                src="/images/hvac1.jpg"
                alt="3D exploded mechanical assembly of industrial HVAC chiller, heat exchanger, pump skid, and custom fabricated ducting"
                className="w-full h-80 lg:h-[460px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        id="commitments"
        ref={commitmentsRef}
        className="py-16 lg:py-24 bg-sage-surface"
      >
        <div className="commitments-scroll-stage">
          <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-gutter-xl commitments-scroll-inner">
            <div className="flex flex-col gap-gutter-md">
              <h2
                data-design-text-token="display-md"
                className="font-display text-display-md-mobile lg:text-display-md text-primary"
              >
                Engineering you can depend on.
              </h2>

              <div
                data-component-id="tabs-horizontal"
                data-component-type="tabs"
                data-component-variant="horizontal"
                className="flex flex-col gap-gutter-xl"
              >
                <div
                  role="tablist"
                  aria-label="Engineering commitments"
                  className="inline-flex items-center gap-gutter-sm"
                >
                  <button
                    role="tab"
                    id="tab-garantie-1"
                    aria-selected="true"
                    aria-controls="panel-garantie-1"
                    tabIndex={0}
                    className="garantie-tab w-9 h-9 rounded-sm bg-primary text-on-primary font-label text-label-lg flex items-center justify-center transition-colors duration-state-change"
                  >
                    <span data-design-text-token="label-lg">01</span>
                  </button>

                  <button
                    role="tab"
                    id="tab-garantie-2"
                    aria-selected="false"
                    aria-controls="panel-garantie-2"
                    tabIndex={-1}
                    className="garantie-tab w-9 h-9 rounded-sm bg-surface text-on-surface border border-outline-variant font-label text-label-lg flex items-center justify-center transition-colors duration-state-change hover:bg-surface-variant"
                  >
                    <span data-design-text-token="label-lg">02</span>
                  </button>

                  <button
                    role="tab"
                    id="tab-garantie-3"
                    aria-selected="false"
                    aria-controls="panel-garantie-3"
                    tabIndex={-1}
                    className="garantie-tab w-9 h-9 rounded-sm bg-surface text-on-surface border border-outline-variant font-label text-label-lg flex items-center justify-center transition-colors duration-state-change hover:bg-surface-variant"
                  >
                    <span data-design-text-token="label-lg">03</span>
                  </button>
                </div>

                <div
                  role="tabpanel"
                  id="panel-garantie-1"
                  aria-labelledby="tab-garantie-1"
                  tabIndex={0}
                  className="garantie-panel"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
                    <div className="lg:col-span-6 flex flex-col gap-gutter-md">
                      <span
                        data-design-text-token="label-md"
                        className="font-label text-label-md text-primary uppercase tracking-wider"
                      >
                        01 â€” Technical Clarity
                      </span>

                      <h3
                        data-design-text-token="headline-md"
                        className="font-headline text-headline-md text-primary"
                      >
                        Understand the Solution Before Execution.
                      </h3>

                      <p
                        data-design-text-token="body-md"
                        className="font-body text-body-md text-on-surface max-w-prose"
                      >
                        We help define project requirements, technical
                        considerations and suitable engineering approaches.
                      </p>
                    </div>

                    <div className="lg:col-span-5 lg:col-start-8">
                      <p
                        data-design-text-token="headline-sm"
                        className="font-headline text-headline-sm text-primary text-balance"
                      >
                        Clear engineering specifications before fabrication or
                        installation begins.
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  role="tabpanel"
                  id="panel-garantie-2"
                  aria-labelledby="tab-garantie-2"
                  tabIndex={0}
                  className="garantie-panel hidden"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
                    <div className="lg:col-span-6 flex flex-col gap-gutter-md">
                      <span
                        data-design-text-token="label-md"
                        className="font-label text-label-md text-primary uppercase tracking-wider"
                      >
                        02 â€” Quality-Focused Execution
                      </span>

                      <h3
                        data-design-text-token="headline-md"
                        className="font-headline text-headline-md text-primary"
                      >
                        Designed with Purpose. Executed with Precision.
                      </h3>

                      <p
                        data-design-text-token="body-md"
                        className="font-body text-body-md text-on-surface max-w-prose"
                      >
                        Our approach emphasizes appropriate system selection,
                        coordinated implementation and engineering quality.
                      </p>
                    </div>

                    <div className="lg:col-span-5 lg:col-start-8">
                      <p
                        data-design-text-token="headline-sm"
                        className="font-headline text-headline-sm text-primary text-balance"
                      >
                        Every subsystem is selected and integrated around
                        operational requirements.
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  role="tabpanel"
                  id="panel-garantie-3"
                  aria-labelledby="tab-garantie-3"
                  tabIndex={0}
                  className="garantie-panel hidden"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
                    <div className="lg:col-span-6 flex flex-col gap-gutter-md">
                      <span
                        data-design-text-token="label-md"
                        className="font-label text-label-md text-primary uppercase tracking-wider"
                      >
                        03 â€” Integrated Project Support
                      </span>

                      <h3
                        data-design-text-token="headline-md"
                        className="font-headline text-headline-md text-primary"
                      >
                        One Engineering Partner. Multiple Capabilities.
                      </h3>

                      <p
                        data-design-text-token="body-md"
                        className="font-body text-body-md text-on-surface max-w-prose"
                      >
                        From initial consultation to commissioning, we support
                        customers according to their agreed project
                        requirements.
                      </p>
                    </div>

                    <div className="lg:col-span-5 lg:col-start-8">
                      <p
                        data-design-text-token="headline-sm"
                        className="font-headline text-headline-sm text-primary text-balance"
                      >
                        Coordinated support across manufacturing, HVAC,
                        refrigeration, and solar systems.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="approach"
        data-scroll-state="customer-journey-transitions"
        className="py-16 lg:py-24 bg-surface"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="relative rounded-xl bg-deep-pine text-on-deep-pine p-6 md:p-12 overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md mb-10">
              <div
                data-component-id="tabs-with-icon"
                data-component-type="tabs"
                data-component-variant="with-icon"
                className="inline-flex flex-wrap items-center gap-gutter-sm"
                role="tablist"
                aria-label="Customer engineering journey"
              >
                <button
                  type="button"
                  role="tab"
                  id="proc-tab-guide"
                  aria-selected="true"
                  aria-controls="proc-panel-guide"
                  tabIndex={0}
                  className="proc-tab inline-flex items-center gap-2 rounded-full bg-lime-accent text-on-lime-accent px-5 py-2.5 font-label text-label-lg transition-colors duration-state-change"
                >
                  <span
                    className="material-symbols-outlined text-title-lg"
                    aria-hidden="true"
                  >
                    explore
                  </span>

                  <span data-design-text-token="label-lg">
                    I need engineering guidance
                  </span>
                </button>

                <button
                  type="button"
                  role="tab"
                  id="proc-tab-clear"
                  aria-selected="false"
                  aria-controls="proc-panel-clear"
                  tabIndex={-1}
                  className="proc-tab inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-5 py-2.5 font-label text-label-lg transition-colors duration-state-change hover:bg-surface-variant hover:text-dark-slate"
                >
                  <span
                    className="material-symbols-outlined text-title-lg"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>

                  <span data-design-text-token="label-lg">
                    I know what I need
                  </span>
                </button>
              </div>

              <a
                href="#contact"
                data-component-id="button-primary"
                data-component-type="button"
                data-component-variant="primary"
                className="inline-flex items-center justify-center rounded-full bg-lime-accent text-on-lime-accent px-6 py-3 font-label text-label-lg transition-colors duration-state-change hover:bg-mint-surface"
              >
                <span data-design-text-token="label-lg">
                  Start Planning My Project
                </span>
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              <div className="lg:col-span-5 flex flex-col gap-gutter-md">
                <span
                  data-design-text-token="label-md"
                  className="font-label text-label-md text-lime-accent tracking-wider uppercase"
                >
                  OUR APPROACH
                </span>

                <h2
                  data-design-text-token="display-md"
                  className="font-display text-display-md-mobile lg:text-display-md text-on-deep-pine text-balance"
                >
                  Every great project begins with the right engineering.
                </h2>

                <p
                  data-design-text-token="body-md"
                  className="font-body text-body-md text-mint-surface text-pretty"
                >
                  Whether you have detailed technical requirements or need
                  guidance defining your project, our engineering approach helps
                  you move from concept to execution.
                </p>
              </div>

              <div
                id="proc-panel-guide"
                role="tabpanel"
                aria-labelledby="proc-tab-guide"
                className="proc-panel lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"
              >
                <div className="rounded-lg bg-primary p-gutter-lg flex flex-col gap-gutter-xs">
                  <h3
                    data-design-text-token="body-lg"
                    className="font-body text-body-lg font-medium text-lime-accent"
                  >
                    1. Initial consultation
                  </h3>

                  <p
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-on-primary"
                  >
                    Discuss operational goals, capacity, and site constraints.
                  </p>
                </div>

                <div className="rounded-lg bg-primary p-gutter-lg flex flex-col gap-gutter-xs">
                  <h3
                    data-design-text-token="body-lg"
                    className="font-body text-body-lg font-medium text-lime-accent"
                  >
                    2. Facility assessment
                  </h3>

                  <p
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-on-primary"
                  >
                    Evaluate existing utilities, thermal loads, and layout.
                  </p>
                </div>

                <div className="rounded-lg bg-primary p-gutter-lg flex flex-col gap-gutter-xs">
                  <h3
                    data-design-text-token="body-lg"
                    className="font-body text-body-lg font-medium text-lime-accent"
                  >
                    3. Preliminary calculations
                  </h3>

                  <p
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-on-primary"
                  >
                    Model cooling capacity, airflow, and solar sizing.
                  </p>
                </div>

                <div className="rounded-lg bg-primary p-gutter-lg flex flex-col gap-gutter-xs">
                  <h3
                    data-design-text-token="body-lg"
                    className="font-body text-body-lg font-medium text-lime-accent"
                  >
                    4. System recommendations
                  </h3>

                  <p
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-on-primary"
                  >
                    Select optimal HVAC, cold storage, or energy architecture.
                  </p>
                </div>

                <div className="rounded-lg bg-primary p-gutter-lg flex flex-col gap-gutter-xs">
                  <h3
                    data-design-text-token="body-lg"
                    className="font-body text-body-lg font-medium text-lime-accent"
                  >
                    5. Project planning
                  </h3>

                  <p
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-on-primary"
                  >
                    Define engineering scope, fabrication, and execution
                    timeline.
                  </p>
                </div>

                <div className="rounded-lg bg-primary p-gutter-lg flex flex-col gap-gutter-xs">
                  <h3
                    data-design-text-token="body-lg"
                    className="font-body text-body-lg font-medium text-lime-accent"
                  >
                    6. Technical support
                  </h3>

                  <p
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-on-primary"
                  >
                    Guided engineering support through commissioning.
                  </p>
                </div>
              </div>

              <div
                id="proc-panel-clear"
                role="tabpanel"
                aria-labelledby="proc-tab-clear"
                className="proc-panel hidden lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"
              >
                <div className="rounded-lg bg-primary p-gutter-lg flex flex-col gap-gutter-xs">
                  <h3
                    data-design-text-token="body-lg"
                    className="font-body text-body-lg font-medium text-lime-accent"
                  >
                    1. Requirement assessment
                  </h3>

                  <p
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-on-primary"
                  >
                    Review your technical specifications and project brief.
                  </p>
                </div>

                <div className="rounded-lg bg-primary p-gutter-lg flex flex-col gap-gutter-xs">
                  <h3
                    data-design-text-token="body-lg"
                    className="font-body text-body-lg font-medium text-lime-accent"
                  >
                    2. Technical feasibility
                  </h3>

                  <p
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-on-primary"
                  >
                    Validate load tolerances, space, and power integration.
                  </p>
                </div>

                <div className="rounded-lg bg-primary p-gutter-lg flex flex-col gap-gutter-xs">
                  <h3
                    data-design-text-token="body-lg"
                    className="font-body text-body-lg font-medium text-lime-accent"
                  >
                    3. Equipment selection
                  </h3>

                  <p
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-on-primary"
                  >
                    Match chillers, ducting, or storage units to specs.
                  </p>
                </div>

                <div className="rounded-lg bg-primary p-gutter-lg flex flex-col gap-gutter-xs">
                  <h3
                    data-design-text-token="body-lg"
                    className="font-body text-body-lg font-medium text-lime-accent"
                  >
                    4. Engineering proposal
                  </h3>

                  <p
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-on-primary"
                  >
                    Deliver itemized technical scope and commercial proposal.
                  </p>
                </div>

                <div className="rounded-lg bg-primary p-gutter-lg flex flex-col gap-gutter-xs">
                  <h3
                    data-design-text-token="body-lg"
                    className="font-body text-body-lg font-medium text-lime-accent"
                  >
                    5. Manufacturing &amp; implementation
                  </h3>

                  <p
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-on-primary"
                  >
                    Custom fabrication, installation, and system integration.
                  </p>
                </div>

                <div className="rounded-lg bg-primary p-gutter-lg flex flex-col gap-gutter-xs">
                  <h3
                    data-design-text-token="body-lg"
                    className="font-body text-body-lg font-medium text-lime-accent"
                  >
                    6. Testing &amp; commissioning
                  </h3>

                  <p
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-on-primary"
                  >
                    Verify system performance and operational readiness.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="engineering-lab"
        data-scroll-state="interactive-engineering-calculator"
        className="py-16 lg:py-24 bg-sage-surface "
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs max-w-prose">
              <span
                data-design-text-token="label-md"
                className="font-label text-label-md text-primary tracking-wider uppercase"
              >
                INTERACTIVE ENGINEERING LAB
              </span>

              <h2
                data-design-text-token="display-md"
                className="font-display text-display-md-mobile lg:text-display-md text-primary text-balance"
              >
                See your project before it exists.
              </h2>

              <p
                data-design-text-token="body-lg"
                className="font-body text-body-lg text-on-surface"
              >
                Configure your facility, explore interactive interior and
                exterior views, and visualize preliminary industrial engineering
                requirements in real time.
              </p>
            </div>

            <span
              data-design-text-token="label-md"
              className="inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 font-label text-label-md text-primary w-fit shrink-0"
            >
              <span
                className="material-symbols-outlined text-title-lg"
                aria-hidden="true"
              >
                view_in_ar
              </span>
              Preliminary Engineering Estimates
            </span>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="radiogroup"
            aria-label="Industry selection"
          >
            <button
              type="button"
              aria-pressed="true"
              className="lab-industry-btn rounded-full bg-primary text-on-primary px-4 py-2 font-label text-label-md transition-colors duration-state-change"
              data-industry="Industrial Manufacturing"
              data-load-factor="0.045"
            >
              Industrial Manufacturing
            </button>

            <button
              type="button"
              aria-pressed="false"
              className="lab-industry-btn rounded-full bg-surface text-on-surface border border-outline-variant px-4 py-2 font-label text-label-md transition-colors duration-state-change hover:bg-surface-variant"
              data-industry="Cold Storage"
              data-load-factor="0.075"
            >
              Cold Storage
            </button>

            <button
              type="button"
              aria-pressed="false"
              className="lab-industry-btn rounded-full bg-surface text-on-surface border border-outline-variant px-4 py-2 font-label text-label-md transition-colors duration-state-change hover:bg-surface-variant"
              data-industry="Food Processing"
              data-load-factor="0.060"
            >
              Food Processing
            </button>

            <button
              type="button"
              aria-pressed="false"
              className="lab-industry-btn rounded-full bg-surface text-on-surface border border-outline-variant px-4 py-2 font-label text-label-md transition-colors duration-state-change hover:bg-surface-variant"
              data-industry="Pharmaceutical Clean Room"
              data-load-factor="0.080"
            >
              Pharmaceutical Clean Room
            </button>

            <button
              type="button"
              aria-pressed="false"
              className="lab-industry-btn rounded-full bg-surface text-on-surface border border-outline-variant px-4 py-2 font-label text-label-md transition-colors duration-state-change hover:bg-surface-variant"
              data-industry="Warehouse &amp; Logistics"
              data-load-factor="0.032"
            >
              Warehouse &amp; Logistics
            </button>

            <button
              type="button"
              aria-pressed="false"
              className="lab-industry-btn rounded-full bg-surface text-on-surface border border-outline-variant px-4 py-2 font-label text-label-md transition-colors duration-state-change hover:bg-surface-variant"
              data-industry="Commercial Office"
              data-load-factor="0.040"
            >
              Commercial Office
            </button>

            <button
              type="button"
              aria-pressed="false"
              className="lab-industry-btn rounded-full bg-surface text-on-surface border border-outline-variant px-4 py-2 font-label text-label-md transition-colors duration-state-change hover:bg-surface-variant"
              data-industry="Healthcare"
              data-load-factor="0.065"
            >
              Healthcare
            </button>

            <button
              type="button"
              aria-pressed="false"
              className="lab-industry-btn rounded-full bg-surface text-on-surface border border-outline-variant px-4 py-2 font-label text-label-md transition-colors duration-state-change hover:bg-surface-variant"
              data-industry="Industrial Solar Plant"
              data-load-factor="0.025"
            >
              Industrial Solar Plant
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
            <div className="lg:col-span-3 rounded-xl bg-surface p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <h3
                  data-design-text-token="title-lg"
                  className="font-title text-title-lg text-primary"
                >
                  Facility Configuration
                </h3>

                <button
                  type="button"
                  id="lab-mobile-toggle"
                  className="lg:hidden font-label text-label-md text-primary underline"
                >
                  Toggle
                </button>
              </div>

              <div
                id="lab-controls-body"
                className="grid grid-cols-2 lg:grid-cols-1 gap-gutter-sm"
              >
                <label className="flex flex-col gap-1">
                  <span
                    data-design-text-token="label-md"
                    className="font-label text-label-md text-dark-slate"
                  >
                    Building length (m)
                  </span>

                  <input
                    type="number"
                    id="lab-length"
                    defaultValue={40}
                    min="10"
                    max="200"
                    className="rounded-lg border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span
                    data-design-text-token="label-md"
                    className="font-label text-label-md text-dark-slate"
                  >
                    Building width (m)
                  </span>

                  <input
                    type="number"
                    id="lab-width"
                    defaultValue={25}
                    min="10"
                    max="150"
                    className="rounded-lg border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span
                    data-design-text-token="label-md"
                    className="font-label text-label-md text-dark-slate"
                  >
                    Building height (m)
                  </span>

                  <input
                    type="number"
                    id="lab-height"
                    defaultValue={8}
                    min="3"
                    max="30"
                    className="rounded-lg border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span
                    data-design-text-token="label-md"
                    className="font-label text-label-md text-dark-slate"
                  >
                    Number of floors
                  </span>

                  <input
                    type="number"
                    id="lab-floors"
                    defaultValue={1}
                    min="1"
                    max="10"
                    className="rounded-lg border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span
                    data-design-text-token="label-md"
                    className="font-label text-label-md text-dark-slate"
                  >
                    Occupancy (staff)
                  </span>

                  <input
                    type="number"
                    id="lab-occupancy"
                    defaultValue={45}
                    min="1"
                    max="1000"
                    className="rounded-lg border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span
                    data-design-text-token="label-md"
                    className="font-label text-label-md text-dark-slate"
                  >
                    Equipment quantity
                  </span>

                  <input
                    type="number"
                    id="lab-equipment"
                    defaultValue={6}
                    min="1"
                    max="100"
                    className="rounded-lg border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface"
                  />
                </label>

                <label className="flex flex-col gap-1 col-span-2 lg:col-span-1">
                  <span
                    data-design-text-token="label-md"
                    className="font-label text-label-md text-dark-slate"
                  >
                    HVAC system
                  </span>

                  <select
                    id="lab-hvac"
                    className="rounded-lg border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface"
                  >
                    <option value="Chilled Water + AHU">
                      Chilled Water + AHU
                    </option>

                    <option value="VRF Commissioning">VRF Commissioning</option>

                    <option value="Industrial Refrigeration">
                      Industrial Refrigeration
                    </option>
                  </select>
                </label>

                <label className="flex flex-col gap-1">
                  <span
                    data-design-text-token="label-md"
                    className="font-label text-label-md text-dark-slate"
                  >
                    Storage capacity (MT)
                  </span>

                  <input
                    type="number"
                    id="lab-storage"
                    defaultValue={20}
                    min="0"
                    max="5000"
                    className="rounded-lg border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span
                    data-design-text-token="label-md"
                    className="font-label text-label-md text-dark-slate"
                  >
                    Solar integration
                  </span>

                  <select
                    id="lab-solar"
                    className="rounded-lg border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface"
                  >
                    <option value="Yes">Rooftop Solar EPC</option>

                    <option value="No">Grid Only</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1 col-span-2 lg:col-span-1">
                  <span
                    data-design-text-token="label-md"
                    className="font-label text-label-md text-dark-slate"
                  >
                    Thermal energy storage
                  </span>

                  <select
                    id="lab-tes"
                    className="rounded-lg border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface"
                  >
                    <option value="Integrated">Integrated TES Tank</option>

                    <option value="None">Standard Operation</option>
                  </select>
                </label>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-xl bg-deep-pine text-on-deep-pine p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div
                  className="flex flex-wrap items-center gap-1.5"
                  role="group"
                  aria-label="3D facility view modes"
                >
                  <button
                    type="button"
                    aria-pressed="true"
                    className="lab-view-btn rounded-full bg-lime-accent text-on-lime-accent px-3.5 py-1.5 font-label text-label-md transition-colors"
                    data-view="Exterior"
                    data-caption="Exterior concept ? Rooftop solar PV and industrial shell"
                  >
                    Exterior
                  </button>

                  <button
                    type="button"
                    aria-pressed="false"
                    className="lab-view-btn rounded-full bg-primary text-on-primary px-3.5 py-1.5 font-label text-label-md transition-colors hover:bg-surface hover:text-dark-slate"
                    data-view="Interior"
                    data-caption="Interior layout ? Configurable facility equipment"
                  >
                    Interior
                  </button>

                  <button
                    type="button"
                    aria-pressed="false"
                    className="lab-view-btn rounded-full bg-primary text-on-primary px-3.5 py-1.5 font-label text-label-md transition-colors hover:bg-surface hover:text-dark-slate"
                    data-view="Cutaway"
                    data-caption="Cutaway view ? Interior layout and visible systems"
                  >
                    Cutaway
                  </button>

                  <button
                    type="button"
                    aria-pressed="false"
                    className="lab-view-btn rounded-full bg-primary text-on-primary px-3.5 py-1.5 font-label text-label-md transition-colors hover:bg-surface hover:text-dark-slate"
                    data-view="Exploded"
                    data-caption="Exploded view ? Facility shell and configurable plant"
                  >
                    Exploded
                  </button>

                  <button
                    type="button"
                    aria-pressed="false"
                    className="lab-view-btn rounded-full bg-primary text-on-primary px-3.5 py-1.5 font-label text-label-md transition-colors hover:bg-surface hover:text-dark-slate"
                    data-view="Blueprint"
                    data-caption="Blueprint view ? Illustrative dimensional envelope"
                  >
                    Blueprint
                  </button>

                  <button
                    type="button"
                    aria-pressed="false"
                    className="lab-view-btn rounded-full bg-primary text-on-primary px-3.5 py-1.5 font-label text-label-md transition-colors hover:bg-surface hover:text-dark-slate"
                    data-view="Isometric"
                    data-caption="Isometric view ? Configured facility footprint and systems"
                  >
                    Isometric
                  </button>
                </div>
              </div>

              <div className="relative rounded-lg overflow-hidden bg-surface">
                <EngineeringLabScene
                  configuration={labConfiguration}
                  view={labView}
                />

                <div className="absolute bottom-3 left-3 right-3 rounded-lg bg-deep-pine/90 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
                  <span
                    id="lab-view-caption"
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-on-deep-pine"
                  >
                    Exterior Architectural Model â€” Rooftop solar PV, chillers,
                    and warehouse shell
                  </span>

                  <span
                    id="lab-active-industry-badge"
                    data-design-text-token="label-md"
                    className="font-label text-label-md text-lime-accent"
                  >
                    Industrial Manufacturing
                  </span>
                </div>
              </div>

              <p
                data-design-text-token="body-sm"
                className="font-body text-body-sm text-mint-surface"
              >
                Interactive 3D geometry, equipment placement, and facility
                envelope scale dynamically with your selected dimensions and
                industry parameters.
              </p>
            </div>

            <div className="lg:col-span-3 rounded-xl bg-surface p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <span
                  data-design-text-token="label-md"
                  className="font-label text-label-md text-primary uppercase tracking-wider"
                >
                  Preliminary Engineering Estimates
                </span>

                <div className="rounded-lg bg-neutral-card p-3.5 flex flex-col gap-0.5">
                  <span
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-on-surface-variant"
                  >
                    Total facility area
                  </span>

                  <span
                    id="res-area"
                    data-design-text-token="title-lg"
                    className="font-title text-title-lg font-semibold text-primary"
                  >
                    1,000 mÂ²
                  </span>
                </div>

                <div className="rounded-lg bg-neutral-card p-3.5 flex flex-col gap-0.5">
                  <span
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-on-surface-variant"
                  >
                    Building volume
                  </span>

                  <span
                    id="res-volume"
                    data-design-text-token="title-lg"
                    className="font-title text-title-lg font-semibold text-primary"
                  >
                    8,000 mÂ³
                  </span>
                </div>

                <div className="rounded-lg bg-neutral-card p-3.5 flex flex-col gap-0.5">
                  <span
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-on-surface-variant"
                  >
                    Estimated cooling load
                  </span>

                  <span
                    id="res-cooling"
                    data-design-text-token="title-lg"
                    className="font-title text-title-lg font-semibold text-primary"
                  >
                    45 TR
                  </span>
                </div>

                <div className="rounded-lg bg-neutral-card p-3.5 flex flex-col gap-0.5">
                  <span
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-on-surface-variant"
                  >
                    Airflow requirements
                  </span>

                  <span
                    id="res-airflow"
                    data-design-text-token="title-lg"
                    className="font-title text-title-lg font-semibold text-primary"
                  >
                    18,000 CFM
                  </span>
                </div>

                <div className="rounded-lg bg-neutral-card p-3.5 flex flex-col gap-0.5">
                  <span
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-on-surface-variant"
                  >
                    Equipment requirements
                  </span>

                  <span
                    id="res-equipment"
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm font-medium text-dark-slate"
                  >
                    6 units Â· Chilled Water + AHU
                  </span>
                </div>

                <div className="rounded-lg bg-neutral-card p-3.5 flex flex-col gap-0.5">
                  <span
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-on-surface-variant"
                  >
                    Solar capacity
                  </span>

                  <span
                    id="res-solar"
                    data-design-text-token="title-lg"
                    className="font-title text-title-lg font-semibold text-primary"
                  >
                    100 kWp
                  </span>
                </div>

                <div className="rounded-lg bg-neutral-card p-3.5 flex flex-col gap-0.5">
                  <span
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-on-surface-variant"
                  >
                    Storage requirements
                  </span>

                  <span
                    id="res-storage"
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm font-medium text-dark-slate"
                  >
                    20 MT Cold Room Â· Integrated TES
                  </span>
                </div>
              </div>

              <a
                href="#contact"
                data-component-id="button-primary-proposal"
                data-component-type="button"
                data-component-variant="primary"
                className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-6 py-3 font-label text-label-lg transition-colors duration-state-change hover:bg-deep-pine text-center"
              >
                <span data-design-text-token="label-lg">
                  Request Detailed Engineering Proposal
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="industries" className="py-16 lg:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-prose">
            <span
              data-design-text-token="label-md"
              className="font-label text-label-md text-primary tracking-wider uppercase"
            >
              INDUSTRIES WE SERVE
            </span>

            <h2
              data-design-text-token="display-md"
              className="font-display text-display-md-mobile lg:text-display-md text-primary text-balance"
            >
              Engineered for Real-World Challenges.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
            <article className="rounded-xl bg-neutral-card p-gutter-lg flex flex-col gap-gutter-sm">
              <span
                className="material-symbols-outlined text-headline-md text-primary"
                aria-hidden="true"
              >
                factory
              </span>

              <h3
                data-design-text-token="body-lg"
                className="font-body text-body-lg font-medium text-primary"
              >
                Industrial manufacturing
              </h3>

              <p
                data-design-text-token="body-sm"
                className="font-body text-body-sm text-on-surface"
              >
                Custom fabrication, process chillers, oil cooling, and
                shop-floor ventilation.
              </p>
            </article>

            <article className="rounded-xl bg-neutral-card p-gutter-lg flex flex-col gap-gutter-sm">
              <span
                className="material-symbols-outlined text-headline-md text-primary"
                aria-hidden="true"
              >
                eco
              </span>

              <h3
                data-design-text-token="body-lg"
                className="font-body text-body-lg font-medium text-primary"
              >
                Agriculture &amp; horticulture
              </h3>

              <p
                data-design-text-token="body-sm"
                className="font-body text-body-sm text-on-surface"
              >
                Solar-integrated green cold storage and post-harvest
                preservation chambers.
              </p>
            </article>

            <article className="rounded-xl bg-neutral-card p-gutter-lg flex flex-col gap-gutter-sm">
              <span
                className="material-symbols-outlined text-headline-md text-primary"
                aria-hidden="true"
              >
                restaurant
              </span>

              <h3
                data-design-text-token="body-lg"
                className="font-body text-body-lg font-medium text-primary"
              >
                Food processing
              </h3>

              <p
                data-design-text-token="body-sm"
                className="font-body text-body-sm text-on-surface"
              >
                Hygienic temperature-controlled processing lines and thermal
                energy storage.
              </p>
            </article>

            <article className="rounded-xl bg-neutral-card p-gutter-lg flex flex-col gap-gutter-sm">
              <span
                className="material-symbols-outlined text-headline-md text-primary"
                aria-hidden="true"
              >
                biotech
              </span>

              <h3
                data-design-text-token="body-lg"
                className="font-body text-body-lg font-medium text-primary"
              >
                Pharmaceutical industries
              </h3>

              <p
                data-design-text-token="body-sm"
                className="font-body text-body-sm text-on-surface"
              >
                Precision HVAC, clean-room air handling, and controlled
                cold-chain storage.
              </p>
            </article>

            <article className="rounded-xl bg-neutral-card p-gutter-lg flex flex-col gap-gutter-sm">
              <span
                className="material-symbols-outlined text-headline-md text-primary"
                aria-hidden="true"
              >
                warehouse
              </span>

              <h3
                data-design-text-token="body-lg"
                className="font-body text-body-lg font-medium text-primary"
              >
                Warehousing &amp; logistics
              </h3>

              <p
                data-design-text-token="body-sm"
                className="font-body text-body-sm text-on-surface"
              >
                High-volume industrial ventilation, PUF storage zones, and
                rooftop solar EPC.
              </p>
            </article>

            <article className="rounded-xl bg-neutral-card p-gutter-lg flex flex-col gap-gutter-sm">
              <span
                className="material-symbols-outlined text-headline-md text-primary"
                aria-hidden="true"
              >
                local_hospital
              </span>

              <h3
                data-design-text-token="body-lg"
                className="font-body text-body-lg font-medium text-primary"
              >
                Healthcare
              </h3>

              <p
                data-design-text-token="body-sm"
                className="font-body text-body-sm text-on-surface"
              >
                Reliable VRF commissioning, chiller plants, and medical-grade
                air distribution.
              </p>
            </article>

            <article className="rounded-xl bg-neutral-card p-gutter-lg flex flex-col gap-gutter-sm sm:col-span-2">
              <span
                className="material-symbols-outlined text-headline-md text-primary"
                aria-hidden="true"
              >
                apartment
              </span>

              <h3
                data-design-text-token="body-lg"
                className="font-body text-body-lg font-medium text-primary"
              >
                Commercial infrastructure
              </h3>

              <p
                data-design-text-token="body-sm"
                className="font-body text-body-sm text-on-surface"
              >
                Energy-focused HVAC architecture, solar power integration, and
                engineering consultancy.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="clients" className="py-16 lg:py-20 bg-neutral-card ">
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-prose">
            <span
              data-design-text-token="label-md"
              className="font-label text-label-md text-primary tracking-wider uppercase"
            >
              OUR CLIENTS
            </span>

            <h2
              data-design-text-token="headline-lg"
              className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary text-balance"
            >
              Trusted by industrial and engineering leaders.
            </h2>
          </div>

          <ClientsMarquee />
        </div>
      </section>

      <section id="projects" className="py-16 lg:py-24 bg-sage-surface ">
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-prose">
            <span
              data-design-text-token="label-md"
              className="font-label text-label-md text-primary tracking-wider uppercase"
            >
              ENGINEERING IN ACTION
            </span>

            <h2
              data-design-text-token="display-md"
              className="font-display text-display-md-mobile lg:text-display-md text-primary text-balance"
            >
              Real Engineering. Real Applications.
            </h2>
          </div>

          <div className="rounded-xl bg-surface overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 relative">
              <img
                src="/images/greencoldstorage2.png"
                alt="Illustrative 3D engineering model of the 20 MT Green Cold Storage facility"
                className="w-full h-72 lg:h-full object-cover"
              />

              <span
                data-design-text-token="label-md"
                className="absolute top-4 left-4 rounded-full bg-deep-pine/90 text-lime-accent px-3.5 py-1.5 font-label text-label-md"
              >
                Illustrative 3D Engineering Model
              </span>
            </div>

            <div className="lg:col-span-6 p-6 md:p-10 flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <span
                  data-design-text-token="label-md"
                  className="font-label text-label-md text-primary uppercase tracking-wider"
                >
                  Featured Engineering Application
                </span>

                <h3
                  data-design-text-token="headline-md"
                  className="font-headline text-headline-md text-primary"
                >
                  20 MT Green Cold Storage
                </h3>

                <p
                  data-design-text-token="body-md"
                  className="font-body text-body-md text-on-surface"
                >
                  An integrated cold storage solution combining refrigeration,
                  insulated storage infrastructure and energy-focused
                  engineering.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-4 ">
                <div className="flex flex-col gap-1">
                  <span
                    data-design-text-token="label-md"
                    className="font-label text-label-md text-on-surface-variant"
                  >
                    Storage capacity
                  </span>

                  <span
                    data-design-text-token="title-lg"
                    className="font-title text-title-lg font-medium text-primary"
                  >
                    20 Metric Tonnes (MT)
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <span
                    data-design-text-token="label-md"
                    className="font-label text-label-md text-on-surface-variant"
                  >
                    Engineering solution
                  </span>

                  <span
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-dark-slate"
                  >
                    PUF insulated cold rooms &amp; industrial refrigeration unit
                  </span>
                </div>

                <div className="sm:col-span-2 flex flex-col gap-1">
                  <span
                    data-design-text-token="label-md"
                    className="font-label text-label-md text-on-surface-variant"
                  >
                    Technology integration
                  </span>

                  <span
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-dark-slate"
                  >
                    Solar-integrated power readiness, balanced airflow
                    distribution, and thermal load management.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-16 lg:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <span
                data-design-text-token="label-md"
                className="font-label text-label-md text-primary tracking-wider uppercase"
              >
                ABOUT US
              </span>

              <h2
                data-design-text-token="display-md"
                className="font-display text-display-md-mobile lg:text-display-md text-primary text-balance"
              >
                Built on Engineering. Driven by Innovation.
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
            </div>

            <div className="lg:col-span-5 rounded-xl bg-neutral-card overflow-hidden flex flex-col">
              <img
                src="/images/1.png"
                alt="Unexgen Technology Pvt. Ltd. industrial manufacturing facility"
                className="w-full h-52 object-cover bg-surface "
              />

              <div className="p-gutter-xl flex flex-col gap-gutter-md">
                <span
                  data-design-text-token="label-md"
                  className="font-label text-label-md text-primary uppercase tracking-wider"
                >
                  Company Profile
                </span>

                <div className="flex flex-col gap-1">
                  <span
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-on-surface-variant"
                  >
                    Organization
                  </span>

                  <span
                    data-design-text-token="title-lg"
                    className="font-title text-title-lg font-medium text-primary"
                  >
                    Unexgen Technology Pvt. Ltd.
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <span
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-on-surface-variant"
                  >
                    Established
                  </span>

                  <span
                    data-design-text-token="body-md"
                    className="font-body text-body-md text-dark-slate"
                  >
                    November 2025
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <span
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-on-surface-variant"
                  >
                    Location
                  </span>

                  <span
                    data-design-text-token="body-md"
                    className="font-body text-body-md text-dark-slate"
                  >
                    Chhatrapati Sambhajinagar (Aurangabad), Maharashtra, India
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <span
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-on-surface-variant"
                  >
                    Tagline
                  </span>

                  <span
                    data-design-text-token="body-md"
                    className="font-body text-body-md font-medium text-primary"
                  >
                    Engineering the Next Generation of Industry.
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            <div className="rounded-xl bg-sage-surface p-gutter-xl flex flex-col gap-gutter-sm">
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
                To advance industrial engineering through innovative, efficient
                and responsible technologies.
              </p>
            </div>

            <div className="rounded-xl bg-sage-surface p-gutter-xl flex flex-col gap-gutter-sm">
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
      </section>

      <section
        id="team"
        aria-labelledby="team-title"
        className="py-16 lg:py-24 bg-sage-surface"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-primary tracking-wider uppercase">
              OUR TEAM
            </span>
            <h2
              id="team-title"
              className="font-display text-display-md-mobile lg:text-display-md text-primary text-balance"
            >
              Engineering minds, working together.
            </h2>
            <p className="font-body text-body-lg text-on-surface">
              Meet the people leading Unexgenâ€™s work across industrial
              engineering and integrated energy solutions.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: "Musharraf Khan", role: "CEO" },
              { name: "Mukhtadeer Khan", role: "Team member" },
              { name: "Mojez Khan", role: "Team member" },
              { name: "Danish Khan", role: "Team member" },
            ].map((member) => (
              <article
                key={member.name}
                className="overflow-hidden rounded-xl bg-surface"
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
                <div className="flex min-h-28 flex-col justify-center gap-1 p-gutter-lg">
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
      </section>

      <section id="updates" className="py-16 lg:py-24 bg-surface ">
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2
                data-design-text-token="headline-md"
                className="font-headline text-headline-md text-dark-slate"
              >
                Engineering Beyond the Drawing Board.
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
                className="inline-flex items-center gap-2 rounded-full border border-outline-variant bg-surface px-4 py-2 font-label text-label-md text-dark-slate hover:bg-sage-surface transition-colors duration-state-change"
              >
                <span
                  className="material-symbols-outlined text-title-lg text-primary"
                  aria-hidden="true"
                >
                  language
                </span>

                <span data-design-text-token="label-md">Website</span>
              </a>

              <a
                href="https://wa.me/918275582562"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-outline-variant bg-surface px-4 py-2 font-label text-label-md text-dark-slate hover:bg-sage-surface transition-colors duration-state-change"
              >
                <span
                  className="material-symbols-outlined text-title-lg text-primary"
                  aria-hidden="true"
                >
                  chat
                </span>

                <span data-design-text-token="label-md">WhatsApp</span>
              </a>
            </div>
          </div>

          <div
            id="social-feed"
            className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch"
          >
            <article
              data-component-id="card-elevated"
              data-component-type="card"
              data-component-variant="elevated"
              className="h-full rounded-xl bg-surface overflow-hidden flex flex-col justify-between"
            >
              <img
                src="/images/hvac1.jpg"
                alt="Industrial HVAC systems, chillers, and custom duct fabrication"
                className="w-full h-72 object-cover"
              />

              <div className="p-gutter-lg flex flex-col gap-gutter-md">
                <span
                  data-design-text-token="label-md"
                  className="font-label text-label-md text-primary"
                >
                  HVAC &amp; VRF Commissioning
                </span>

                <p
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-on-surface"
                >
                  Precision industrial ducting, water and oil chillers, and VRF
                  commissioning engineered for demanding plant environments.
                </p>
              </div>
            </article>

            <article
              data-component-id="card-elevated"
              data-component-type="card"
              data-component-variant="elevated"
              className="h-full rounded-xl bg-surface overflow-hidden flex flex-col justify-between"
            >
              <img
                src="/images/greencoldstorage2.png"
                alt="Solar-integrated PUF insulated cold storage system visualization"
                className="w-full h-72 object-cover"
              />

              <div className="p-gutter-lg flex flex-col gap-gutter-md">
                <span
                  data-design-text-token="label-md"
                  className="font-label text-label-md text-primary"
                >
                  Cold Storage Systems
                </span>

                <p
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-on-surface"
                >
                  PUF insulated cold rooms and solar-integrated refrigeration
                  engineering for agricultural and commercial storage.
                </p>
              </div>
            </article>

            <article
              data-component-id="card-elevated"
              data-component-type="card"
              data-component-variant="elevated"
              className="h-full rounded-xl bg-surface overflow-hidden flex flex-col justify-between"
            >
              <img
                src="/images/4.png"
                alt="Industrial rooftop solar EPC and renewable energy infrastructure"
                className="w-full h-72 object-cover"
              />

              <div className="p-gutter-lg flex flex-col gap-gutter-md">
                <span
                  data-design-text-token="label-md"
                  className="font-label text-label-md text-primary"
                >
                  Solar EPC &amp; Thermal Storage
                </span>

                <p
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-on-surface"
                >
                  Integrating industrial rooftop solar infrastructure with
                  thermal energy storage and heat exchange systems.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="bilan" className="py-16 lg:py-24 bg-primary text-on-primary">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <h2
              data-design-text-token="display-lg"
              className="font-display text-display-lg-mobile lg:text-display-lg text-on-primary text-balance"
            >
              Ready to engineer your facility?
            </h2>

            <p
              data-design-text-token="headline-sm"
              className="font-headline text-headline-sm text-lime-accent"
            >
              Engineering the Next Generation of Industry.
            </p>

            <div className="pt-2">
              <a
                href="#contact"
                data-component-id="button-primary"
                data-component-type="button"
                data-component-variant="primary"
                className="inline-flex items-center justify-center rounded-full bg-lime-accent text-on-lime-accent px-6 py-3 font-label text-label-lg transition-colors duration-state-change hover:bg-mint-surface"
              >
                <span data-design-text-token="label-lg">
                  Request a Consultation
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl bg-deep-pine p-gutter-xl flex flex-col gap-gutter-md">
            <p
              data-design-text-token="title-lg"
              className="font-title text-title-lg text-on-deep-pine"
            >
              Where are you in your project?
            </p>

            <p
              id="bilan-feedback"
              data-design-text-token="body-sm"
              className="font-body text-body-sm text-mint-surface"
            >
              Start with an initial consultation and facility assessment with
              our engineering team.
            </p>

            <div className="flex flex-wrap gap-gutter-sm">
              <button
                type="button"
                data-bilan-msg="Share your technical specificationsâ€”we will validate feasibility and prepare an engineering proposal."
                className="bilan-choice rounded-full bg-lime-accent text-on-lime-accent px-4 py-2 font-label text-label-md transition-colors duration-state-change hover:bg-mint-surface"
              >
                <span data-design-text-token="label-md">
                  I know what I need
                </span>
              </button>

              <button
                type="button"
                data-bilan-msg="Start with an initial consultation and facility assessment with our engineering team."
                className="bilan-choice rounded-full border border-outline text-on-deep-pine px-4 py-2 font-label text-label-md transition-colors duration-state-change hover:bg-primary"
              >
                <span data-design-text-token="label-md">I need guidance</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section
        id="newsletter"
        className="py-16 lg:py-20 bg-dark-slate text-on-dark-slate"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-sm">
            <span
              data-design-text-token="label-md"
              className="font-label text-label-md text-lime-accent"
            >
              Technical Briefings
            </span>

            <h2
              data-design-text-token="headline-lg"
              className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-dark-slate"
            >
              Stay updated on industrial engineering
            </h2>

            <p
              data-design-text-token="body-md"
              className="font-body text-body-md text-mint-surface max-w-prose"
            >
              Engineering insights on HVAC systems, green cold storage, thermal
              energy management, and industrial solar infrastructure.
            </p>
          </div>

          <form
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
                className="w-full rounded-lg border border-outline bg-dark-slate px-4 py-3 font-body text-body-md text-on-dark-slate placeholder:text-outline focus:border-lime-accent focus:ring-lime-accent"
              />
            </label>

            <button
              type="submit"
              data-component-id="button-primary"
              data-component-type="button"
              data-component-variant="primary"
              className="inline-flex items-center justify-center rounded-full bg-lime-accent text-on-lime-accent px-6 py-3 font-label text-label-lg transition-colors duration-state-change hover:bg-mint-surface shrink-0"
            >
              <span data-design-text-token="label-lg">Subscribe</span>
            </button>
          </form>
          <p
            id="newsletter-status"
            role="status"
            className="hidden font-body text-body-sm text-mint-surface lg:col-span-6 lg:col-start-7"
          ></p>
        </div>
      </section>

      <section className="py-8 bg-surface overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-wrap items-center justify-between gap-gutter-md text-dark-slate">
          <span
            data-design-text-token="body-md"
            className="font-body text-body-md font-medium"
          >
            Industrial Manufacturing
          </span>

          <span
            className="w-2 h-2 rounded-full bg-primary"
            aria-hidden="true"
          ></span>

          <span
            data-design-text-token="body-md"
            className="font-body text-body-md font-medium"
          >
            HVAC &amp; Chiller Systems
          </span>

          <span
            className="w-2 h-2 rounded-full bg-primary"
            aria-hidden="true"
          ></span>

          <span
            data-design-text-token="body-md"
            className="font-body text-body-md font-medium"
          >
            20 MT Green Cold Storage
          </span>

          <span
            className="w-2 h-2 rounded-full bg-primary"
            aria-hidden="true"
          ></span>

          <span
            data-design-text-token="body-md"
            className="font-body text-body-md font-medium"
          >
            Solar EPC &amp; Thermal Storage
          </span>
        </div>
      </section>

      <section id="faq" className="py-16 lg:py-24 bg-surface ">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
            <h2
              data-design-text-token="display-md"
              className="font-display text-display-md-mobile lg:text-display-md text-primary text-balance"
            >
              Frequently asked questions
            </h2>

            <p
              data-design-text-token="body-lg"
              className="font-body text-body-lg text-on-surface-variant max-w-prose"
            >
              Clear answers on how Unexgen Technology Pvt. Ltd. approaches
              engineering consultancy, manufacturing, and project execution.
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <div
              className="faq-item rounded-xl bg-neutral-card overflow-hidden"
              data-open="true"
            >
              <h3 className="faq-heading">
                <button
                  id="faq-question-1"
                  type="button"
                  className="faq-toggle w-full flex items-center justify-between text-left"
                  aria-expanded="true"
                  aria-controls="faq-answer-1"
                >
                  <span
                    data-design-text-token="title-lg"
                    className="font-title text-title-lg text-primary"
                  >
                    What capabilities does Unexgen Technology combine under one
                    roof?
                  </span>

                  <span
                    className="faq-icon material-symbols-outlined text-title-lg text-primary"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </button>
              </h3>

              <div
                id="faq-answer-1"
                className="faq-panel"
                role="region"
                aria-labelledby="faq-question-1"
                aria-hidden="false"
              >
                <div className="faq-panel-inner">
                  <p
                    data-design-text-token="body-md"
                    className="font-body text-body-md text-on-surface"
                  >
                    We integrate industrial manufacturing, engineering
                    consultancy, HVAC &amp; industrial cooling, solar-integrated
                    cold storage, thermal energy storage, and solar EPC
                    infrastructure.
                  </p>
                </div>
              </div>
            </div>

            <div className="faq-item rounded-xl bg-neutral-card overflow-hidden">
              <h3 className="faq-heading">
                <button
                  id="faq-question-2"
                  type="button"
                  className="faq-toggle w-full flex items-center justify-between text-left"
                  aria-expanded="false"
                  aria-controls="faq-answer-2"
                >
                  <span
                    data-design-text-token="title-lg"
                    className="font-title text-title-lg text-primary"
                  >
                    How accurate are the Engineering Lab calculations?
                  </span>

                  <span
                    className="faq-icon material-symbols-outlined text-title-lg text-primary"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </button>
              </h3>

              <div
                id="faq-answer-2"
                className="faq-panel"
                role="region"
                aria-labelledby="faq-question-2"
                aria-hidden="true"
                inert
              >
                <div className="faq-panel-inner">
                  <p
                    data-design-text-token="body-md"
                    className="font-body text-body-md text-on-surface"
                  >
                    The Engineering Lab provides Preliminary Engineering
                    Estimates based on building dimensions and industry
                    parameters. Our engineers follow up with detailed load
                    calculations and site feasibility assessments.
                  </p>
                </div>
              </div>
            </div>

            <div className="faq-item rounded-xl bg-neutral-card overflow-hidden">
              <h3 className="faq-heading">
                <button
                  id="faq-question-3"
                  type="button"
                  className="faq-toggle w-full flex items-center justify-between text-left"
                  aria-expanded="false"
                  aria-controls="faq-answer-3"
                >
                  <span
                    data-design-text-token="title-lg"
                    className="font-title text-title-lg text-primary"
                  >
                    Do you offer both custom fabrication and engineering
                    consultancy?
                  </span>

                  <span
                    className="faq-icon material-symbols-outlined text-title-lg text-primary"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </button>
              </h3>

              <div
                id="faq-answer-3"
                className="faq-panel"
                role="region"
                aria-labelledby="faq-question-3"
                aria-hidden="true"
                inert
              >
                <div className="faq-panel-inner">
                  <p
                    data-design-text-token="body-md"
                    className="font-body text-body-md text-on-surface"
                  >
                    Yes. We support clients from initial technical feasibility
                    and equipment selection through custom manufacturing,
                    industrial ducting fabrication, installation, and
                    commissioning.
                  </p>
                </div>
              </div>
            </div>

            <div className="faq-item rounded-xl bg-neutral-card overflow-hidden">
              <h3 className="faq-heading">
                <button
                  id="faq-question-4"
                  type="button"
                  className="faq-toggle w-full flex items-center justify-between text-left"
                  aria-expanded="false"
                  aria-controls="faq-answer-4"
                >
                  <span
                    data-design-text-token="title-lg"
                    className="font-title text-title-lg text-primary"
                  >
                    Where is Unexgen Technology Pvt. Ltd. located?
                  </span>

                  <span
                    className="faq-icon material-symbols-outlined text-title-lg text-primary"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </button>
              </h3>

              <div
                id="faq-answer-4"
                className="faq-panel"
                role="region"
                aria-labelledby="faq-question-4"
                aria-hidden="true"
                inert
              >
                <div className="faq-panel-inner">
                  <p
                    data-design-text-token="body-md"
                    className="font-body text-body-md text-on-surface"
                  >
                    We are based in Chilkalthana MIDC, Naregaon, Chhatrapati
                    Sambhajinagar (Aurangabad), Maharashtra, India, and work
                    with industrial and commercial clients on project
                    requirements.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-16 lg:py-24 bg-sage-surface">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="rounded-xl bg-surface overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 bg-deep-pine text-on-deep-pine flex flex-col justify-between">
              <img
                src="/images/3.png"
                alt="Unexgen Technology modern office contact hub and engineering consultation desk"
                className="w-full h-64 lg:h-72 object-cover bg-surface"
              />

              <div className="p-6 md:p-8 flex flex-col gap-gutter-md flex-1 justify-between">
                <div className="flex flex-col gap-gutter-xs">
                  <span
                    data-design-text-token="label-md"
                    className="font-label text-label-md text-lime-accent uppercase tracking-wider"
                  >
                    Direct Engineering Desk
                  </span>

                  <h3
                    data-design-text-token="headline-sm"
                    className="font-headline text-headline-sm text-on-deep-pine"
                  >
                    Unexgen Technology Pvt. Ltd.
                  </h3>
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex items-start gap-3">
                    <span
                      className="material-symbols-outlined text-title-lg text-lime-accent shrink-0"
                      aria-hidden="true"
                    >
                      call
                    </span>

                    <div className="flex flex-col">
                      <span
                        data-design-text-token="label-md"
                        className="font-label text-label-md text-mint-surface"
                      >
                        Phone
                      </span>

                      <a
                        href="tel:+917972745051"
                        data-design-text-token="body-sm"
                        className="font-body text-body-sm text-on-deep-pine hover:text-lime-accent"
                      >
                        +91 79727 45051
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span
                      className="material-symbols-outlined text-title-lg text-lime-accent shrink-0"
                      aria-hidden="true"
                    >
                      chat
                    </span>

                    <div className="flex flex-col">
                      <span
                        data-design-text-token="label-md"
                        className="font-label text-label-md text-mint-surface"
                      >
                        WhatsApp
                      </span>

                      <a
                        href="https://wa.me/918275582562"
                        target="_blank"
                        rel="noopener noreferrer"
                        data-design-text-token="body-sm"
                        className="font-body text-body-sm text-on-deep-pine hover:text-lime-accent"
                      >
                        +91 82755 82562
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span
                      className="material-symbols-outlined text-title-lg text-lime-accent shrink-0"
                      aria-hidden="true"
                    >
                      mail
                    </span>

                    <div className="flex flex-col">
                      <span
                        data-design-text-token="label-md"
                        className="font-label text-label-md text-mint-surface"
                      >
                        Email
                      </span>

                      <a
                        href="mailto:office.unexgentechnology@gmail.com"
                        data-design-text-token="body-sm"
                        className="font-body text-body-sm text-on-deep-pine hover:text-lime-accent break-all"
                      >
                        office.unexgentechnology@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span
                      className="material-symbols-outlined text-title-lg text-lime-accent shrink-0"
                      aria-hidden="true"
                    >
                      location_on
                    </span>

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
                        Chilkalthana MIDC, Naregaon, Chhatrapati Sambhajinagar,
                        Maharashtra, India
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span
                      className="material-symbols-outlined text-title-lg text-lime-accent shrink-0"
                      aria-hidden="true"
                    >
                      schedule
                    </span>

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
                        Mondayâ€“Saturday, 9 AMâ€“5 PM (subject to confirmation)
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 p-6 md:p-12 flex flex-col gap-gutter-lg justify-center">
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

              <form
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

                    <option value="Agriculture &amp; Horticulture">
                      Agriculture &amp; Horticulture
                    </option>

                    <option value="Food Processing">Food Processing</option>

                    <option value="Pharmaceutical Industries">
                      Pharmaceutical Industries
                    </option>

                    <option value="Warehousing &amp; Logistics">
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

                    <option value="HVAC &amp; Industrial Cooling">
                      HVAC &amp; Industrial Cooling
                    </option>

                    <option value="Green Cold Storage">
                      Green Cold Storage
                    </option>

                    <option value="Thermal Energy Storage">
                      Thermal Energy Storage
                    </option>

                    <option value="Solar EPC &amp; Renewable Energy">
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
                    className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-6 py-3 font-label text-label-lg transition-colors duration-state-change hover:bg-deep-pine"
                  >
                    <span data-design-text-token="label-lg">
                      Request a Consultation
                    </span>
                  </button>

                  <a
                    href="https://wa.me/918275582562"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-component-id="button-secondary"
                    data-component-type="button"
                    data-component-variant="secondary"
                    className="inline-flex items-center justify-center rounded-full bg-surface-variant text-on-surface-variant px-6 py-3 font-label text-label-lg transition-colors duration-state-change hover:bg-mint-surface"
                  >
                    <span data-design-text-token="label-lg">
                      Connect on WhatsApp
                    </span>
                  </a>

                  <p
                    id="contact-status"
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-primary hidden w-full"
                  >
                    Your enquiry is ready in WhatsApp. Review it there and tap
                    Send to contact our team.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
