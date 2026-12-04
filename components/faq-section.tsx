import { ArrowUpRight, Plus } from 'lucide-react'
import { SpotlightCard } from './ui/spotlight-card'

const faqs = [
  {
    q: 'What is Green Cold Storage?',
    a: 'Green Cold Storage uses renewable energy such as solar power combined with thermal energy storage and energy-efficient refrigeration to keep produce cold while drastically reducing grid electricity use and carbon emissions.',
  },
  {
    q: 'How much energy can be saved?',
    a: 'Our integrated solar and smart cooling systems typically reduce grid consumption by 20 to 30%, with diesel savings of 3,000 to 4,000 liters per year for facilities that previously relied on backup generators.',
  },
  {
    q: 'What is Thermal Energy Storage?',
    a: 'Thermal Energy Storage (TES) stores cooling energy during off-peak or high solar generation periods and releases it when needed, enabling continuous 24/7 cooling, peak load reduction and lower operating costs.',
  },
  {
    q: 'Do you provide Solar EPC services?',
    a: 'Yes. We offer complete Solar EPC including rooftop solar plants, ground-mounted projects, hybrid solar systems and solar monitoring solutions, integrated directly with your cooling infrastructure.',
  },
  {
    q: 'Do you handle complete project execution?',
    a: 'Yes. We manage everything from design and engineering to installation, commissioning and ongoing support, so you have a single accountable partner throughout.',
  },
  {
    q: 'Is government subsidy support available?',
    a: 'Yes. Our team provides government subsidy assistance, helping you identify and apply for applicable schemes for cold storage and renewable energy projects.',
  },
  {
    q: 'Which industries do you serve?',
    a: 'We serve agriculture and horticulture, food processing, industrial sectors such as manufacturing and pharmaceuticals, and commercial sectors including hotels, hospitals and institutions.',
  },
  {
    q: 'Do you offer AMC and maintenance?',
    a: 'Yes. We provide long-term support and Annual Maintenance Contracts (AMC) to keep your systems running reliably and efficiently across their operating lifespan.',
  },
]

// Server component built on native <details>: every answer is reachable without JavaScript.
export function FaqSection() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  }

  return (
    <section id="faq" className="band">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="wrap">
        <div className="bento-12 items-start">
          <div className="col-span-12 lg:sticky lg:top-28 lg:col-span-4">
            <SpotlightCard variant="dark">
              <div>
                <p className="kicker">FAQ</p>
                <h2>Frequently asked questions</h2>
                <p className="mt-3 text-[var(--muted-on-dark)]">
                  Answers on solar cold rooms, thermal storage buffering,
                  subsidies and turnkey EPC execution. Have site-specific
                  dimensions ready?
                </p>
              </div>
              <div className="actions mt-2">
                <a className="cta" href="#contact">
                  Ask an engineer <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </SpotlightCard>
          </div>

          <div className="col-span-12 lg:col-span-8">
            <div className="faq-list">
              {faqs.map((faq, idx) => (
                <details
                  key={faq.q}
                  name="faq"
                  open={idx === 0}
                  className="faq-item"
                >
                  <summary className="faq-trigger">
                    <span>{faq.q}</span>
                    <span className="faq-trigger-icon" aria-hidden="true">
                      <Plus size={16} />
                    </span>
                  </summary>
                  <p className="faq-panel-body">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
