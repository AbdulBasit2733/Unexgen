'use client'
import { useEffect, useState } from 'react'
import { services, products } from '@/lib/catalogue'
import { salesEmail, whatsapp } from '@/lib/contact'
export function ContactSection() {
  const [service, setService] = useState(''),
    [product, setProduct] = useState(''),
    [draft, setDraft] = useState('')
  useEffect(() => {
    function sync() {
      const q = new URLSearchParams(location.search)
      const s = services.find((s) => s.slug === q.get('service'))
      setService(s?.slug || '')
      setProduct(
        products.find(
          (p) => p.title === q.get('product') && p.service === s?.slug,
        )?.title || '',
      )
      setDraft('')
    }
    sync()
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])
  return (
    <section id="contact" className="section contact">
      <div className="wrap split">
        <div>
          <p className="kicker">Project enquiries</p>
          <h2>Request a quote</h2>
          <p>
            Tell our engineers about your facility and the system you have in
            mind.
          </p>
          <a href={'mailto:' + salesEmail}>{salesEmail}</a>
        </div>
        <form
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
          <div className="fields">
            <label>
              Name
              <input required name="Name" autoComplete="name" />
            </label>
            <label>
              Company
              <input name="Company" autoComplete="organization" />
            </label>
            <label>
              Mobile
              <input required type="tel" name="Mobile" autoComplete="tel" />
            </label>
            <label>
              Email
              <input type="email" name="Email" autoComplete="email" />
            </label>
            <label>
              City
              <input name="City" autoComplete="address-level2" />
            </label>
            <label>
              Service
              <select
                name="Service"
                value={services.find((s) => s.slug === service)?.name || ''}
                onChange={(e) => {
                  setService(
                    services.find((s) => s.name === e.target.value)?.slug || '',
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
              Project details{product && <small>{product}</small>}
              <textarea name="Requirement" rows={3} />
            </label>
          </div>
          <button className="cta" type="submit">
            Continue in WhatsApp ↗
          </button>
          {draft && (
            <p role="status">
              Press Send in WhatsApp.{' '}
              <a href={draft} target="_blank" rel="noreferrer">
                Open prepared message
              </a>
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
