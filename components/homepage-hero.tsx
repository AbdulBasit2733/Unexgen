"use client";
import { useRef } from "react";
import { ScrollFacilityHero } from "./scroll-facility-hero";
export function HomepageHero() {
  const heroRef = useRef<HTMLElement>(null);
  return (
    <section
      ref={heroRef}
      id="home"
      data-scroll-state="hero-facility-intro"
      className="hero-scroll-track min-h-svh relative overflow-hidden bg-neutral-card"
    >
      {/* Decorative architectural grid, tonal shapes, and drafting contours */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="hero-blueprint-grid absolute inset-0 opacity-75" />
        <div className="absolute -top-24 right-[-6%] h-[28rem] w-[28rem] rounded-full bg-mint-surface/55 blur-3xl max-md:h-64 max-md:w-64" />
        <div className="absolute top-[16%] right-[10%] h-60 w-60 rounded-full bg-lime-accent/25 blur-2xl max-md:hidden" />
        <div className="absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-sage-surface/90 blur-2xl" />
        <div className="absolute bottom-8 left-[4%] hidden h-36 w-52 rounded-lg border border-outline-variant/65 bg-sage-surface/65 lg:block" />
        <div className="absolute top-12 left-[6%] hidden h-20 w-20 rounded-lg border border-outline-variant/55 bg-surface/50 lg:block" />
        <svg
          className="absolute inset-0 h-full w-full text-primary/15"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle
            cx="1060"
            cy="420"
            r="305"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="6 8"
          />
          <circle
            cx="1060"
            cy="420"
            r="415"
            stroke="currentColor"
            strokeWidth="0.75"
          />
          <path
            d="M720 900L1440 180"
            stroke="currentColor"
            strokeWidth="0.75"
            strokeDasharray="4 8"
          />
          <path
            d="M84 112H124M104 92V132"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path
            d="M1316 780H1356M1336 760V800"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path
            d="M84 780H108M84 780V756"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path
            d="M1356 112H1332M1356 112V136"
            stroke="currentColor"
            strokeWidth="1.25"
          />
        </svg>
      </div>

      <div className="hero-scroll-content relative z-10 flex min-h-svh items-center max-[960px]:min-h-0 w-full max-w-[1440px] mx-auto px-5 md:px-8 py-4 sm:py-5 md:py-12 lg:py-14">
        {/* Hero narrative and interactive scene share the pinned story layout. */}
        <ScrollFacilityHero targetRef={heroRef} />
      </div>
    </section>
  );
}
