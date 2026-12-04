import Image from 'next/image'
import {
  ArrowUpRight,
  Snowflake,
  Wind,
  BatteryCharging,
  Sun,
} from 'lucide-react'
import { AnimatedTooltip } from '@/components/ui/animated-tooltip'
import { Hero } from '@/components/hero'
import { ProductGallery } from '@/components/product-gallery'
import { BentoGrid } from '@/components/ui/bento-grid'
import { TracingBeam } from '@/components/ui/tracing-beam'
import { TestimonialsSection } from '@/components/testimonials-section'
import { FaqSection } from '@/components/faq-section'
import { ContactSection } from '@/components/contact-section'
import { products, services, servicePath, teamMembers } from '@/lib/catalogue'
const icons = [Snowflake, Wind, BatteryCharging, Sun]
export default function HomePage() {
  return (
    <main>
      <Hero />
      <section id="services" className="section">
        <div className="wrap">
          <p className="kicker">Our services</p>
          <h2>Engineering capabilities</h2>
          <div className="service-grid">
            {services.map((s, i) => {
              const Icon = icons[i]
              return (
                <a className="service" href={servicePath(s)} key={s.slug}>
                  <Icon size={30} strokeWidth={1.4} />
                  <h3>{s.name}</h3>
                  <p>{s.description}</p>
                  <ArrowUpRight size={20} />
                </a>
              )
            })}
          </div>
        </div>
      </section>
      <section id="projects" className="band">
        <div className="wrap split project">
          <Image
            src="/images/greencoldstorage2.png"
            width={800}
            height={500}
            alt="Interior view of refrigerated storage"
          />
          <div>
            <p className="kicker">Featured project</p>
            <h2>20 MT Green Cold Storage</h2>
            <p>
              Solar generation, thermal storage and monitored refrigeration work
              together to keep produce cool through changing power conditions.
            </p>
            <a className="textlink" href="/services/green-cold-storage">
              Explore cold storage ↗
            </a>
          </div>
        </div>
      </section>
      <section id="products" className="section">
        <div className="wrap">
          <p className="kicker">Product catalogue</p>
          <h2>Systems for your facility</h2>
          <p>
            Explore equipment for refrigeration, air handling and on-site
            generation.
          </p>
          <BentoGrid className="catalogue">
            {products.map((p) => (
              <ProductGallery key={p.title} product={p} />
            ))}
          </BentoGrid>
        </div>
      </section>
      <section id="calculators" className="band dark">
        <div className="wrap">
          <p className="kicker">Sizing tools</p>
          <h2>Plan your installation</h2>
          <div className="tool-links">
            {services
              .filter((s) => s.calculator)
              .map((s) => (
                <a href={servicePath(s) + '#calculator'} key={s.slug}>
                  {s.name} calculator <ArrowUpRight size={20} />
                </a>
              ))}
          </div>
        </div>
      </section>
      <section id="technology" className="section">
        <div className="wrap split">
          <div id="sustainability">
            <p className="kicker">Cooling technology</p>
            <h2>From sunlight to cold storage</h2>
          </div>
          <TracingBeam>
            <ol className="steps">
              <li>
                <h3>Generate on site</h3>
                <p>Solar modules supply electricity during daylight hours.</p>
              </li>
              <li>
                <h3>Store thermal energy</h3>
                <p>
                  Use available generation to charge the storage system for
                  later demand.
                </p>
              </li>
              <li>
                <h3>Maintain the cold chain</h3>
                <p>
                  Controls coordinate refrigeration and stored cooling as
                  conditions change.
                </p>
              </li>
            </ol>
          </TracingBeam>
        </div>
      </section>
      <TestimonialsSection />
      <section className="section" id="about">
        <div className="wrap split">
          <div>
            <p className="kicker">Company</p>
            <h2 id="team">The engineering team</h2>
          </div>
          <div>
            <p>
              Unexgen Technology brings cooling, energy storage and solar
              engineering together in Maharashtra. Our team handles system
              design, installation, commissioning and ongoing maintenance.
            </p>
            <p id="industries">
              We serve agriculture, food processing, manufacturing,
              pharmaceuticals and commercial facilities.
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
                <ul>
                  {teamMembers.map((m) => (
                    <li key={m.name}>
                      {m.name} &middot; {m.role}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <a className="textlink" href="#contact">
              Discuss your project ↗
            </a>
          </div>
        </div>
      </section>
      <FaqSection />
      <ContactSection />
    </main>
  )
}
