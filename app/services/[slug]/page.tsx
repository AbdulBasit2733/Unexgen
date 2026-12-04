import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { services, products, quotePath, servicePath } from '@/lib/catalogue'
import { ProductGallery } from '@/components/product-gallery'
import { Calculator } from '@/components/calculator'
type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }))
}
async function selected(params: Props['params']) {
  const { slug } = await params
  return services.find((s) => s.slug === slug) ?? notFound()
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = await selected(params)
  const title = s.name + ' | Unexgen Technology'
  return {
    title,
    description: s.description,
    alternates: { canonical: servicePath(s) },
    openGraph: {
      title,
      description: s.description,
      url: servicePath(s),
      images: ['/images/' + s.image],
    },
    twitter: {
      title,
      description: s.description,
      images: ['/images/' + s.image],
    },
  }
}
export default async function ServicePage({ params }: Props) {
  const s = await selected(params),
    items = products.filter((p) => p.service === s.slug)
  return (
    <main>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <a className="textlink" href="/#services">
              ← All services
            </a>
            <h1>{s.name}</h1>
            <p>{s.description}</p>
            <div className="actions">
              <a className="cta" href={quotePath(s.slug)}>
                Request a quote ↗
              </a>
              {s.calculator && (
                <a className="textlink" href="#calculator">
                  Open calculator ↓
                </a>
              )}
            </div>
          </div>
          <div className="hero-photo">
            <Image
              src={'/images/' + s.image}
              fill
              sizes="(min-width:800px) 50vw,100vw"
              alt={s.name + ' equipment'}
            />
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2>Applications</h2>
          <ul className="tool-links">
            {s.applications.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
          {(s.calculator === 'cold' || s.calculator === null) && (
            <a className="textlink" href="/#projects">
              View the 20 MT cold storage project ↗
            </a>
          )}
        </div>
      </section>
      {s.calculator && <Calculator kind={s.calculator} name={s.name} />}
      {items.length > 0 && (
        <section className="section">
          <div className="wrap">
            <h2>Related products</h2>
            <div className="related">
              {items.map((p) => (
                <ProductGallery product={p} key={p.title} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}
