import { ArrowUpRight, ArrowDown, ShieldCheck, MapPin, Wrench } from 'lucide-react'
import { HeroParallax } from './ui/hero-parallax'

const projectImages = [
  {
    title: '20 MT Green Cold Storage',
    link: '/#projects',
    thumbnail: '/images/project-coldstorage.png',
  },
  {
    title: 'Solar EPC',
    link: '/services/solar-epc',
    thumbnail: '/images/solar1.jpg',
  },
  {
    title: 'Industrial HVAC',
    link: '/services/hvac-solutions',
    thumbnail: '/images/hvac1.jpg',
  },
  {
    title: 'Cold room interiors',
    link: '/services/green-cold-storage',
    thumbnail: '/images/greencoldstorage2.png',
  },
]

export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="kicker">Cold chain &amp; renewable energy</p>
          <h1>
            Cold storage,
            <span className="hero-accent">solar powered.</span>
          </h1>
          <p>
            Integrated refrigeration, thermal storage and solar engineering for
            farms, processors and industrial facilities.
          </p>
          <div className="actions">
            <a className="cta" href="#contact">
              Request a quote <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a className="textlink" href="#services">
              Explore services <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="hero-proof">
            <span className="pill-tag">
              <MapPin size={14} aria-hidden="true" />
              Chikalthana MIDC, Maharashtra
            </span>
            <span className="pill-tag">
              <Wrench size={14} aria-hidden="true" />
              Design, EPC &amp; AMC
            </span>
            <span className="pill-tag">
              <ShieldCheck size={14} aria-hidden="true" />
              20 MT Cold Storage Installed
            </span>
          </div>
        </div>
        <HeroParallax products={projectImages} />
      </div>
    </section>
  )
}
