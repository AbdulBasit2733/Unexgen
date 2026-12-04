'use client'
import { useState } from 'react'
import Image from 'next/image'
import { Pause, Play, Building2 } from 'lucide-react'
import { Marquee } from './ui/marquee'

const testimonials = [
  {
    quote:
      'Unexgen delivered an energy-efficient cooling solution that has run flawlessly. Their engineering team understood our pharmaceutical requirements perfectly.',
    name: 'ACG',
    src: '/images/clients/acg.png',
    designation: 'Capsule Manufacturing',
  },
  {
    quote:
      'Reliable, well-engineered and on time. The system handled our peak production loads without interruption and reduced our operating costs.',
    name: 'Nath Foils Pvt. Ltd.',
    src: '/images/clients/nath-foils.jpg',
    designation: 'Industrial Manufacturing',
  },
  {
    quote:
      'From design to commissioning, their team has been outstanding. The HVAC and cooling installation across our campus has worked without interruption.',
    name: 'ICEEM College',
    src: '/images/clients/iceem.png',
    designation: 'Education Institution',
  },
  {
    quote:
      'A genuine long-term partner. Their thermal and refrigeration engineering, plus ongoing AMC support, has been exceptional for our plant.',
    name: 'Utkarsha Auto Parts Pvt. Ltd.',
    src: '/images/clients/utkarsha.jpg',
    designation: 'CNC Manufacturing',
  },
]

const partnerOrganizations = [
  {
    name: 'ACG',
    sector: 'Pharmaceuticals',
    logo: '/images/clients/acg.png',
  },
  {
    name: 'Nath Foils Pvt. Ltd.',
    sector: 'Industrial Manufacturing',
    logo: '/images/clients/nath-foils.jpg',
  },
  {
    name: 'ICEEM College',
    sector: 'Academic Campus',
    logo: '/images/clients/iceem.png',
  },
  {
    name: 'Utkarsha Auto Parts Pvt. Ltd.',
    sector: 'CNC Precision',
    logo: '/images/clients/utkarsha.jpg',
  },
  {
    name: 'Sachine Hospital',
    sector: 'Healthcare Facility',
    logo: null,
  },
]

export function TestimonialsSection() {
  const [paused, setPaused] = useState(false)

  return (
    <section className="band" id="testimonials">
      <div className="wrap">
        <div className="section-head">
          <div className="section-head-copy">
            <p className="kicker">Customer perspectives</p>
            <h2>What clients say</h2>
            <p>
              Feedback from pharmaceutical, manufacturing, automotive and
              institutional facilities across Maharashtra.
            </p>
          </div>
          <button
            type="button"
            aria-pressed={paused}
            onClick={() => setPaused((prev) => !prev)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground shadow-[var(--shadow-sm)] hover:border-[var(--border-strong)] motion-reduce:hidden"
          >
            {paused ? (
              <>
                <Play size={15} aria-hidden="true" />
                Resume marquee
              </>
            ) : (
              <>
                <Pause size={15} aria-hidden="true" />
                Pause marquee
              </>
            )}
          </button>
        </div>

        {/* Row 1: Client Review Cards Marquee */}
        <Marquee paused={paused} pauseOnHover duration="38s">
          {testimonials.map((item) => (
            <figure
              key={item.name}
              className="bento-card w-[min(23.5rem,82vw)] shrink-0 motion-reduce:w-full motion-reduce:md:w-[calc(50%-0.75rem)]"
            >
              <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
                <div>
                  <figcaption className="font-semibold text-foreground">
                    {item.name}
                  </figcaption>
                  <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                    {item.designation}
                  </p>
                </div>
                <div className="flex h-11 w-24 shrink-0 items-center justify-center rounded-md bg-background p-1.5">
                  <Image
                    src={item.src}
                    alt={item.name + ' logo'}
                    width={96}
                    height={36}
                    loading="lazy"
                    className="h-full w-auto object-contain"
                  />
                </div>
              </div>
              <blockquote className="text-[0.95rem] leading-relaxed text-foreground">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
            </figure>
          ))}
        </Marquee>

        {/* Row 2: Reverse Partner & Sector Strip */}
        <Marquee
          reverse
          paused={paused}
          pauseOnHover
          duration="30s"
          className="mt-5"
        >
          {partnerOrganizations.map((org) => (
            <div
              key={org.name}
              className="inline-flex min-h-[52px] shrink-0 items-center gap-3 rounded-lg border border-border bg-card px-4 py-2.5 shadow-[var(--shadow-sm)]"
            >
              {org.logo ? (
                <Image
                  src={org.logo}
                  alt={org.name + ' mark'}
                  width={56}
                  height={28}
                  loading="lazy"
                  className="h-6 w-auto object-contain"
                />
              ) : (
                <span className="inline-flex size-7 items-center justify-center rounded-md bg-brand text-primary">
                  <Building2 size={15} aria-hidden="true" />
                </span>
              )}
              <div className="text-left leading-tight">
                <div className="text-sm font-semibold text-foreground">
                  {org.name}
                </div>
                <div className="text-xs text-muted-foreground">
                  {org.sector}
                </div>
              </div>
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
