import React from 'react';
import { Button } from '@/components/ui/button';
import { LightningIcon } from '@/components/icons/Icons';
import Image from 'next/image';

// KPI Counter Component
const KPICounter: React.FC<{ value: string; label: string }> = ({ value, label }) => (
  <div className="text-left">
    <div className="mb-2 text-4xl font-black text-primary md:text-5xl">{value}</div>
    <div className="text-sm font-medium text-white/75 md:text-base">{label}</div>
  </div>
);

export const HeroSection: React.FC = () => {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden bg-background pt-20">
      <Image
        src="/images/solar-home-hero.png"
        alt="Modern solar-powered A-frame home in a mountain landscape at blue hour"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/10" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-16 md:py-24">
        <div className="max-w-3xl">
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/20 bg-black/30 px-5 py-3 backdrop-blur-sm">
            <div className="size-2 rounded-full bg-primary" />
            <span className="text-sm font-semibold text-white">
              ₹10+ Crore in Government Incentives
            </span>
          </div>

          <h1 className="mb-6 text-balance text-5xl font-black leading-tight text-white md:text-6xl lg:text-7xl">
            Power Your Future with{' '}
            <span className="text-primary">Sustainable</span>{' '}Energy
          </h1>

          <h2 className="mb-8 text-xl font-bold text-white/85 md:text-2xl">
            <span className="text-primary">Hydrogen</span> • <span className="text-primary">Solar</span> •{' '}
            <span className="text-primary">EV Infrastructure</span>
          </h2>

          <p className="mb-10 max-w-xl text-lg leading-relaxed text-white/80 md:text-xl">
            Industrial-grade decarbonization infrastructure. Net-zero operations powered by AI-driven microgrids and green hydrogen technology.
          </p>

          <div className="mb-12 flex flex-col gap-4 sm:flex-row">
            <Button variant="primary" icon={<LightningIcon />} className="text-lg px-8 py-4">
              Start Energy Audit
            </Button>
            <Button variant="secondary" className="border-white/30 bg-white/10 text-white text-lg px-8 py-4 hover:bg-white/20">
              View Case Studies
            </Button>
          </div>

          <div className="grid max-w-2xl grid-cols-3 gap-5 border-t border-white/25 pt-6 sm:gap-8">
            <KPICounter value="500+" label="Active Projects" />
            <KPICounter value="99.7%" label="System Uptime" />
            <KPICounter value="₹2.4Cr" label="Avg Savings" />
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
        <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/70 p-2">
          <div className="h-2 w-1 rounded-full bg-primary" />
        </div>
      </div>
    </section>
  );
};
