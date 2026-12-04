'use client'
import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageSquare,
  X,
  CheckCircle2,
  Pause,
  Play,
} from 'lucide-react'
import { services, resolvePrefill } from '@/lib/catalogue'
import { salesEmail, whatsapp } from '@/lib/contact'
import { Marquee } from './ui/marquee'
import { SpotlightCard } from './ui/spotlight-card'

export { resolvePrefill }

const deliverables = [
  '20 MT Solar Cold Rooms',
  'Industrial HVAC Systems',
  'Thermal Energy Storage',
  'Rooftop & Ground Solar EPC',
  'Subsidy Documentation Support',
  'Annual Maintenance (AMC)',
]

export function ContactSection() {
  const [service, setService] = useState('')
  const [product, setProduct] = useState('')
  const [draft, setDraft] = useState('')
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    function sync() {
      const next = resolvePrefill(location.search)
      setService(next.service)
      setProduct(next.product)
      setDraft('')
    }
    sync()
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <div className="section-head">
          <div className="section-head-copy">
            <p className="kicker">Project enquiries</p>
            <h2>Request a quote</h2>
            <p>
              Tell our engineers about your facility, target temperature or
              available rooftop space for a tailored project proposal.
            </p>
          </div>
        </div>

        <div className="bento-12 items-stretch">
          {/* Left Column: Direct Engineering Channels + Capability Marquee */}
          <div className="col-span-12 flex flex-col gap-5 lg:col-span-5">
            <SpotlightCard variant="dark" className="flex-1">
              <div>
                <p className="kicker">Direct channels</p>
                <h3>Speak with our engineering desk</h3>
                <p className="mt-2 text-sm text-[var(--muted-on-dark)]">
                  Share load calculations, cold room dimensions or site drawings
                  directly on WhatsApp or email.
                </p>
              </div>

              <div className="grid gap-3.5 pt-1">
                <a
                  href={whatsapp()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 rounded-md border border-[var(--border-on-dark)] bg-[var(--surface-dark-elevated)] p-3.5 text-background no-underline transition-colors hover:border-primary/60"
                >
                  <span className="bento-icon">
                    <MessageSquare size={18} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <strong className="block text-sm font-semibold text-primary">
                      WhatsApp Engineering Desk
                    </strong>
                    <span className="mt-0.5 block text-sm text-background tabular-nums">
                      +91 82755 82562
                    </span>
                  </span>
                </a>

                <a
                  href={'mailto:' + salesEmail}
                  className="flex items-start gap-3.5 rounded-md border border-[var(--border-on-dark)] bg-[var(--surface-dark-elevated)] p-3.5 text-background no-underline transition-colors hover:border-primary/60"
                >
                  <span className="bento-icon">
                    <Mail size={18} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <strong className="block text-sm font-semibold text-primary">
                      Project Email
                    </strong>
                    <span className="mt-0.5 block break-all text-sm text-background">
                      {salesEmail}
                    </span>
                  </span>
                </a>

                <div className="flex items-start gap-3.5 rounded-md border border-[var(--border-on-dark)] bg-[var(--surface-dark-elevated)] p-3.5">
                  <span className="bento-icon">
                    <MapPin size={18} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 text-sm">
                    <strong className="block font-semibold text-primary">
                      Headquarters &amp; Works
                    </strong>
                    <span className="mt-0.5 block text-[var(--muted-on-dark)]">
                      Chikalthana MIDC, Naregaon, Chhatrapati Sambhajinagar,
                      Maharashtra 431001
                    </span>
                  </div>
                </div>
              </div>
            </SpotlightCard>

            <div className="bento-card-subtle py-4">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-muted-foreground">
                  Turnkey execution scope
                </span>
                <button
                  type="button"
                  aria-pressed={paused}
                  aria-label={paused ? 'Resume scope marquee' : 'Pause scope marquee'}
                  onClick={() => setPaused((p) => !p)}
                  className="inline-flex size-11 items-center justify-center rounded-full hover:bg-background motion-reduce:hidden"
                >
                  {paused ? (
                    <Play size={14} aria-hidden="true" />
                  ) : (
                    <Pause size={14} aria-hidden="true" />
                  )}
                </button>
              </div>
              <Marquee pauseOnHover paused={paused} duration="26s">
                {deliverables.map((item) => (
                  <span
                    key={item}
                    className="pill-tag bg-card whitespace-nowrap"
                  >
                    <CheckCircle2 size={13} aria-hidden="true" />
                    {item}
                  </span>
                ))}
              </Marquee>
            </div>
          </div>

          {/* Right Column: Quote Form Bento Card */}
          <div className="col-span-12 lg:col-span-7">
            <form
              className="bento-card h-full justify-start"
              onChange={() => setDraft('')}
              onSubmit={(e) => {
                e.preventDefault()
                const data = new FormData(e.currentTarget)
                const message = [
                  'Unexgen | Project enquiry',
                  product && 'Product: ' + product,
                  ...Array.from(data.entries())
                    .filter(([, v]) => String(v).trim())
                    .map(([k, v]) => k + ': ' + v),
                ]
                  .filter(Boolean)
                  .join('\n')
                const url = whatsapp(message)
                setDraft(url)
                window.open(url, '_blank', 'noopener,noreferrer')
              }}
            >
              <div className="border-b border-border pb-4">
                <h3>Project specification</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Fill in your contact and site details to open a pre-formatted
                  WhatsApp brief with our team.
                </p>
              </div>

              {product && (
                <div className="flex items-center justify-between gap-3 rounded-md border border-border bg-secondary px-3.5 py-2.5 text-sm">
                  <span>
                    Selected product: <strong>{product}</strong>
                  </span>
                  <button
                    type="button"
                    aria-label="Clear selected product"
                    onClick={() => setProduct('')}
                    className="inline-flex size-11 items-center justify-center rounded-md hover:bg-background"
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                </div>
              )}

              <div className="fields">
                <label>
                  Name *
                  <input
                    required
                    name="Name"
                    autoComplete="name"
                    placeholder="Your full name"
                  />
                </label>
                <label>
                  Company
                  <input
                    name="Company"
                    autoComplete="organization"
                    placeholder="Organization or farm name"
                  />
                </label>
                <label>
                  Mobile *
                  <input
                    required
                    type="tel"
                    name="Mobile"
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                  />
                </label>
                <label>
                  Email
                  <input
                    type="email"
                    name="Email"
                    autoComplete="email"
                    placeholder="you@company.com"
                  />
                </label>
                <label>
                  City
                  <input
                    name="City"
                    autoComplete="address-level2"
                    placeholder="e.g. Chhatrapati Sambhajinagar, Pune"
                  />
                </label>
                <label>
                  Service
                  <select
                    name="Service"
                    value={services.find((s) => s.slug === service)?.name || ''}
                    onChange={(e) => {
                      setService(
                        services.find((s) => s.name === e.target.value)?.slug ||
                          '',
                      )
                      setProduct('')
                    }}
                  >
                    <option value="">Help me choose</option>
                    {services.map((s) => (
                      <option key={s.slug}>{s.name}</option>
                    ))}
                  </select>
                </label>
                <label className="full">
                  Project details
                  <textarea
                    name="Requirement"
                    rows={3}
                    placeholder="Commodity or space dimensions, target temperature, capacity (MT / TR / kW), or timeline..."
                  />
                </label>
              </div>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-2">
                <button className="cta" type="submit">
                  Continue in WhatsApp{' '}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </button>
                <span className="text-xs text-muted-foreground">
                  Opens your prepared project brief directly in WhatsApp.
                </span>
              </div>

              {draft && (
                <p
                  role="status"
                  className="rounded-md border border-border bg-secondary px-3.5 py-2.5 text-sm"
                >
                  Press Send in WhatsApp.{' '}
                  <a
                    href={draft}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold underline underline-offset-4"
                  >
                    Open prepared message
                  </a>
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
