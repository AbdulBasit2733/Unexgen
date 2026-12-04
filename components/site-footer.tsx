import { services, servicePath } from '@/lib/catalogue'
import { salesEmail, whatsapp } from '@/lib/contact'

export function SiteFooter() {
  return (
    <footer>
      <div className="wrap">
        <div className="footgrid">
          <div>
            <h3>Unexgen Technology Pvt. Ltd.</h3>
            <p>
              Green cold storage, HVAC, thermal energy storage and solar EPC
              engineering.
            </p>
            <p className="mt-3">
              Chikalthana MIDC, Naregaon
              <br />
              Chhatrapati Sambhajinagar, Maharashtra 431001
            </p>
          </div>
          <div>
            <h3>Services</h3>
            {services.map((s) => (
              <a key={s.slug} href={servicePath(s)}>
                {s.name}
              </a>
            ))}
          </div>
          <div>
            <h3>Explore</h3>
            {[
              ['Products', 'products'],
              ['Projects', 'projects'],
              ['Calculators', 'calculators'],
              ['Testimonials', 'testimonials'],
              ['FAQ', 'faq'],
              ['Team', 'team'],
            ].map(([label, id]) => (
              <a key={id} href={'/#' + id}>
                {label}
              </a>
            ))}
          </div>
          <div>
            <h3>Contact</h3>
            <a href={whatsapp()}>WhatsApp: +91 82755 82562</a>
            <a href={'mailto:' + salesEmail}>{salesEmail}</a>
            <a href="https://www.linkedin.com/in/unexgen-technology-24539739a/">
              LinkedIn
            </a>
            <a href="https://www.instagram.com/u.nexgen.technology/">
              Instagram
            </a>
            <a href="https://www.facebook.com/61584401981736/about/">
              Facebook
            </a>
          </div>
        </div>
        <div className="foot-bottom">
          <span>Unexgen Technology Pvt. Ltd.</span>
          <span>Chhatrapati Sambhajinagar, Maharashtra</span>
        </div>
      </div>
    </footer>
  )
}
