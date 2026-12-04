import { ArrowUpRight, ArrowDown } from 'lucide-react'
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
          <p className="kicker">Cold chain & renewable energy</p>
          <h1>
            Cold storage,
            <br />
            <em>solar powered.</em>
          </h1>
          <p>
            Integrated refrigeration, thermal storage and solar engineering for
            farms, processors and industrial facilities.
          </p>
          <div className="actions">
            <a className="cta" href="#contact">
              Request a quote <ArrowUpRight size={18} />
            </a>
            <a className="textlink" href="#services">
              Explore services <ArrowDown size={16} />
            </a>
          </div>
        </div>
        <HeroParallax products={projectImages} />
      </div>
    </section>
  )
}
