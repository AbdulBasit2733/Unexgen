import { services, servicePath } from '@/lib/catalogue'
import { salesEmail, whatsapp } from '@/lib/contact'
export function SiteFooter() {
  return (
    <footer>
      <div className="wrap footgrid">
        <div>
          <h3>Unexgen Technology</h3>
          <p>
            Chikalthana MIDC, Naregaon
            <br />
            Chhatrapati Sambhajinagar
            <br />
            Maharashtra 431001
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
          {['Products', 'Projects', 'Calculators', 'Team'].map((s) => (
            <a key={s} href={'/#' + s.toLowerCase()}>
              {s}
            </a>
          ))}
        </div>
        <div>
          <h3>Contact</h3>
          <a href={whatsapp()}>WhatsApp · +91 82755 82562</a>
          <a href={'mailto:' + salesEmail}>{salesEmail}</a>
          <a href="https://www.linkedin.com/in/unexgen-technology-24539739a/">
            LinkedIn
          </a>
          <a href="https://www.instagram.com/u.nexgen.technology/">Instagram</a>
          <a href="https://www.facebook.com/61584401981736/about/">Facebook</a>
        </div>
      </div>
    </footer>
  )
}
