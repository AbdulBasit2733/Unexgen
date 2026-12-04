import { AnimatedTestimonials } from './ui/animated-testimonials'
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
      'From design to commissioning, their team has been outstanding. The HVAC and cooling installation across our campus has been seamless.',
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

export function TestimonialsSection() {
  return (
    <section className="band quotes" id="testimonials">
      <div className="wrap">
        <p className="kicker">Customer perspectives</p>
        <h2>What clients say</h2>
        <AnimatedTestimonials testimonials={testimonials} />
      </div>
    </section>
  )
}
