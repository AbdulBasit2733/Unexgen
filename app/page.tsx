import Image from 'next/image'
import {
  ArrowUpRight,
  Snowflake,
  Wind,
  BatteryCharging,
  Sun,
  Calculator,
  Sprout,
  PackageCheck,
  Factory,
  Building2,
} from 'lucide-react'
import { AnimatedTooltip } from '@/components/ui/animated-tooltip'
import { Hero } from '@/components/hero'
import { ProductGallery } from '@/components/product-gallery'
import { BentoGrid } from '@/components/ui/bento-grid'
import { SpotlightCard } from '@/components/ui/spotlight-card'
import { TracingBeam } from '@/components/ui/tracing-beam'
import { AnimateIn } from '@/components/animate-in'
import { TestimonialsSection } from '@/components/testimonials-section'
import { FaqSection } from '@/components/faq-section'
import { ContactSection } from '@/components/contact-section'
import {
  products,
  services,
  servicePath,
  quotePath,
  teamMembers,
} from '@/lib/catalogue'

const serviceMeta = {
  'green-cold-storage': {
    icon: Snowflake,
    span: 'col-span-12 lg:col-span-7',
    variant: 'dark' as const,
    calcOutputs: 'Internal volume (m³) & refrigeration load (kW)',
  },
  'solar-epc': {
    icon: Sun,
    span: 'col-span-12 lg:col-span-5',
    variant: 'light' as const,
    calcOutputs: 'Module layout count & DC capacity (kWp)',
  },
  'hvac-solutions': {
    icon: Wind,
    span: 'col-span-12 lg:col-span-5',
    variant: 'light' as const,
    calcOutputs: 'Sensible cooling load (kW) & tonnage (TR)',
  },
  'thermal-energy-storage': {
    icon: BatteryCharging,
    span: 'col-span-12 lg:col-span-7',
    variant: 'subtle' as const,
    calcOutputs: '',
  },
}

const orderedServices = [
  services[0], // Green Cold Storage (7 cols)
  services[3], // Solar EPC (5 cols)
  services[1], // HVAC Solutions (5 cols)
  services[2], // Thermal Energy Storage (7 cols)
]

const industries = [
  {
    name: 'Agriculture & Horticulture',
    detail: 'Pre-cooling, ripening chambers and multi-commodity farm storage.',
    icon: Sprout,
    variant: 'light' as const,
  },
  {
    name: 'Food Processing',
    detail: 'Blast freezing, temperature-controlled staging and cold dispatch.',
    icon: PackageCheck,
    variant: 'subtle' as const,
  },
  {
    name: 'Manufacturing & Pharma',
    detail: 'Close-tolerance process cooling, clean airflow and chiller banks.',
    icon: Factory,
    variant: 'subtle' as const,
  },
  {
    name: 'Commercial & Institutions',
    detail: 'Campus HVAC, hospital air handling and rooftop solar integration.',
    icon: Building2,
    variant: 'light' as const,
  },
]

const coolingSteps = [
  {
    step: '01',
    title: 'Generate on site',
    detail:
      'Photovoltaic modules supply clean electricity directly during peak daylight hours, cutting daytime grid draw.',
  },
  {
    step: '02',
    title: 'Store thermal energy',
    detail:
      'Available solar and off-peak capacity charges the thermal storage medium so cooling stays buffered for later demand.',
  },
  {
    step: '03',
    title: 'Maintain the cold chain',
    detail:
      'Automated controls coordinate compressor runtime and stored thermal capacity as ambient conditions shift.',
  },
]

export default function HomePage() {
  return (
    <main>
      <Hero />

      {/* Asymmetric 12-column Engineering Services Bento */}
      <section id="services" className="section">
        <div className="wrap">
          <div className="section-head">
            <div className="section-head-copy">
              <p className="kicker">Our services</p>
              <h2>Engineering capabilities</h2>
              <p>
                Integrated cooling, thermal storage and solar systems engineered
                around your site load and operating schedule.
              </p>
            </div>
            <a className="textlink" href="#calculators">
              Open sizing tools <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>

          <div className="bento-12">
            {orderedServices.map((s, idx) => {
              const meta = serviceMeta[s.slug]
              const Icon = meta.icon
              return (
                <AnimateIn
                  key={s.slug}
                  delay={idx * 60}
                  className={meta.span}
                >
                  <SpotlightCard
                    href={servicePath(s)}
                    variant={meta.variant}
                    className="h-full"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="bento-icon">
                        <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <span
                        className="inline-flex size-9 items-center justify-center rounded-full border border-current/20 transition-transform duration-200 group-hover/spot:translate-x-0.5 group-hover/spot:-translate-y-0.5"
                        aria-hidden="true"
                      >
                        <ArrowUpRight size={18} />
                      </span>
                    </div>

                    <div>
                      <h3>{s.name}</h3>
                      <p
                        className={
                          meta.variant === 'dark'
                            ? 'mt-2 text-[var(--muted-on-dark)]'
                            : 'mt-2 text-muted-foreground'
                        }
                      >
                        {s.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {s.applications.map((app) => (
                        <span key={app} className="pill-tag">
                          {app}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </AnimateIn>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured 20 MT Cold Storage Project Bento */}
      <section id="projects" className="band">
        <div className="wrap">
          <div className="bento-12 items-stretch">
            <div className="col-span-12 lg:col-span-7">
              <div className="project-media h-full">
                <Image
                  src="/images/greencoldstorage2.png"
                  width={800}
                  height={500}
                  loading="lazy"
                  alt="Interior view of the 20 MT refrigerated cold storage installation"
                />
              </div>
            </div>
            <div className="col-span-12 lg:col-span-5">
              <SpotlightCard variant="light" className="h-full">
                <div>
                  <p className="kicker">Featured project</p>
                  <h2>20 MT Green Cold Storage</h2>
                  <p className="mt-3 text-muted-foreground">
                    Solar generation, thermal storage and monitored
                    refrigeration work together to keep produce cool through
                    changing power conditions.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <span className="pill-tag">20 MT Capacity</span>
                    <span className="pill-tag">Solar + Thermal Buffer</span>
                    <span className="pill-tag">Continuous Cold Chain</span>
                  </div>
                </div>
                <div className="actions mt-2">
                  <a
                    className="cta"
                    href={quotePath('green-cold-storage')}
                  >
                    Quote similar plant{' '}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                  <a className="textlink" href="/services/green-cold-storage">
                    Explore cold storage{' '}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </section>

      {/* Product Catalogue Bento Grid */}
      <section id="products" className="section">
        <div className="wrap">
          <div className="section-head">
            <div className="section-head-copy">
              <p className="kicker">Product catalogue</p>
              <h2>Systems for your facility</h2>
              <p>
                Explore modular equipment for refrigeration, air handling and
                on-site solar power generation.
              </p>
            </div>
          </div>
          <BentoGrid>
            {products.map((p, i) => (
              <ProductGallery
                key={p.title}
                product={p}
                className={
                  i === 0
                    ? 'md:col-span-12 xl:col-span-6'
                    : 'md:col-span-6 xl:col-span-3'
                }
              />
            ))}
          </BentoGrid>
        </div>
      </section>

      {/* Engineering Sizing Calculators Dark Bento Band */}
      <section id="calculators" className="band dark">
        <div className="wrap">
          <div className="section-head">
            <div className="section-head-copy">
              <p className="kicker">Sizing tools</p>
              <h2>Plan your installation</h2>
              <p>
                Run preliminary metric calculations for room volume, cooling
                tonnage or rooftop solar array capacity before requesting a
                detailed quote.
              </p>
            </div>
          </div>
          <div className="bento-12">
            {services
              .filter((s) => s.calculator)
              .map((s, idx) => {
                const meta = serviceMeta[s.slug]
                const Icon = meta.icon
                return (
                  <AnimateIn
                    key={s.slug}
                    delay={idx * 60}
                    className="col-span-12 md:col-span-4"
                  >
                    <SpotlightCard
                      href={servicePath(s) + '#calculator'}
                      variant="dark"
                      className="h-full bg-[var(--surface-dark-elevated)]"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="bento-icon">
                          <Icon size={20} aria-hidden="true" />
                        </span>
                        <span className="pill-tag">
                          <Calculator size={13} aria-hidden="true" />
                          Interactive tool
                        </span>
                      </div>
                      <div>
                        <h3>{s.name} calculator</h3>
                        <p className="mt-2 text-sm text-[var(--muted-on-dark)]">
                          {meta.calcOutputs}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                        Launch calculator{' '}
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </span>
                    </SpotlightCard>
                  </AnimateIn>
                )
              })}
          </div>
        </div>
      </section>

      {/* Cooling Sequence with Aceternity Tracing Beam */}
      <section id="technology" className="section">
        <div className="wrap">
          <div className="bento-12 items-start">
            <div
              id="sustainability"
              className="col-span-12 lg:sticky lg:top-28 lg:col-span-5"
            >
              <p className="kicker">Cooling technology</p>
              <h2>From sunlight to cold storage</h2>
              <p className="mt-3 text-muted-foreground">
                By coupling solar PV generation with thermal energy storage and
                intelligent refrigeration controls, facilities lower grid
                dependence and diesel backup costs.
              </p>
            </div>
            <div className="col-span-12 lg:col-span-7">
              <TracingBeam>
                <ol className="steps">
                  {coolingSteps.map((item) => (
                    <li key={item.step} className="bento-card">
                      <div className="flex items-start gap-4">
                        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-brand font-semibold text-primary tabular-nums">
                          {item.step}
                        </span>
                        <div>
                          <h3>{item.title}</h3>
                          <p className="mt-2 text-muted-foreground">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </TracingBeam>
            </div>
          </div>
        </div>
      </section>

      <TestimonialsSection />

      {/* Company & Sectors Bento */}
      <section className="section" id="about">
        <div className="wrap">
          <div className="bento-12 items-stretch">
            <div className="col-span-12 lg:col-span-5">
              <SpotlightCard variant="dark" className="h-full">
                <div>
                  <p className="kicker">Company</p>
                  <h2 id="team">The engineering team</h2>
                  <p className="mt-3 text-[var(--muted-on-dark)]">
                    Unexgen Technology brings cooling, energy storage and solar
                    engineering together in Chhatrapati Sambhajinagar,
                    Maharashtra. Our team handles system design, installation,
                    commissioning and ongoing Annual Maintenance Contracts
                    (AMC).
                  </p>
                  {teamMembers.length > 0 && (
                    <div className="my-6">
                      <div className="mb-4 flex">
                        <AnimatedTooltip
                          items={teamMembers.map((m, id) => ({
                            id,
                            name: m.name,
                            designation: m.role,
                            image: m.portrait,
                          }))}
                        />
                      </div>
                      <ul className="space-y-1 text-sm">
                        {teamMembers.map((m) => (
                          <li key={m.name}>
                            {m.name}, {m.role}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                <div className="actions mt-2">
                  <a className="cta" href="#contact">
                    Discuss your project{' '}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </SpotlightCard>
            </div>

            <div
              id="industries"
              className="col-span-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7"
            >
              {industries.map((sector) => {
                const Icon = sector.icon
                return (
                  <SpotlightCard
                    key={sector.name}
                    variant={sector.variant}
                    className="h-full"
                  >
                    <span className="bento-icon">
                      <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <div>
                      <h3>{sector.name}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {sector.detail}
                      </p>
                    </div>
                  </SpotlightCard>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <FaqSection />
      <ContactSection />
    </main>
  )
}
