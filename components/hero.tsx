"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import {
  ArrowRight,
  Sun,
  Snowflake,
  Gauge,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";

const slides = [
  {
    image: "/images/solar1.jpg",
    eyebrow: "Green Cooling & Renewable Energy",
    eyebrowIcon: Sun,
    heading: "Sustainability-Driven Smart Cooling & Renewable Energy Solutions",
    subheading:
      "Advanced Green Cold Storage, HVAC Engineering, Thermal Energy Storage and Solar EPC Solutions designed to improve profitability while reducing environmental impact.",
    stats: [
      { icon: Sun, label: "Solar Powered" },
      { icon: Snowflake, label: "24/7 Cooling" },
      { icon: Gauge, label: "20-30% Grid Cut" },
    ],
  },
  {
    image: "/images/hvac1.jpg",
    eyebrow: "HVAC Engineering & Industrial Cooling",
    eyebrowIcon: Snowflake,
    heading: "Precision-Engineered HVAC & Industrial Refrigeration Systems",
    subheading:
      "From industrial HVAC to large-scale refrigeration, our engineering teams design and commission reliable, energy-efficient systems tailored to your operations.",
    stats: [
      { icon: Snowflake, label: "Industrial HVAC" },
      { icon: Gauge, label: "Energy Efficient" },
      { icon: Sun, label: "Low Carbon" },
    ],
  },
  {
    image: "/images/greencoldstorage3.png",
    eyebrow: "Solar EPC & Thermal Energy Storage",
    eyebrowIcon: Gauge,
    heading: "Integrated Solar EPC & Thermal Storage Cooling Systems",
    subheading:
      "Our smart cooling ecosystem combines solar power generation, thermal energy storage and intelligent automation to deliver 24/7 cooling with dramatically lower operating costs.",
    stats: [
      { icon: Sun, label: "Rooftop Solar EPC" },
      { icon: Snowflake, label: "Thermal Storage" },
      { icon: Gauge, label: "Remote Monitoring" },
    ],
  },
];

const SLIDE_DURATION = 4000; // ms per slide
const TRANSITION_DUR = 1.2; // seconds (crossfade)
const easing = [0.22, 1, 0.36, 1] as const;

/* Ken Burns configurations — one per slide, cycles if more slides are added */
const kenBurns = [
  {
    initial: { scale: 1.12, x: "2%", y: "2%" },
    animate: { scale: 1.0, x: "-2%", y: "-1%" },
  },
  {
    initial: { scale: 1.1, x: "-3%", y: "1%" },
    animate: { scale: 1.0, x: "2%", y: "-2%" },
  },
  {
    initial: { scale: 1.08, x: "0%", y: "3%" },
    animate: { scale: 1.0, x: "0%", y: "-1%" },
  },
] as const;

/* Content entrance animation (blur + slide-up) */
const contentVariants = {
  hidden: { opacity: 0, y: 32, filter: "blur(4px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export function Hero() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const startTimer = useCallback(() => {
    clearTimer();
    timerRef.current = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, SLIDE_DURATION);
  }, []);

  const goTo = (index: number) => {
    if (animating || index === current) return;
    setAnimating(true);
    setCurrent(index);
    startTimer(); // reset auto-advance on manual nav
    setTimeout(() => setAnimating(false), 900);
  };

  const next = () => goTo((current + 1) % slides.length);
  const prev = () => goTo((current - 1 + slides.length) % slides.length);

  // Auto-advance on mount and after every slide change
  useEffect(() => {
    startTimer();
    return clearTimer;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current]);

  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen items-center overflow-hidden"
      aria-label="Hero"
    >
      {/* ── Image Layers (Ken Burns crossfade) ─────────────────────────── */}
      {slides.map((slide, i) => {
        const kb = kenBurns[i % kenBurns.length];
        const isActive = i === current;
        return (
          <motion.div
            key={i}
            className="absolute inset-0 z-0 will-change-[opacity]"
            initial={{ opacity: 0 }}
            animate={{ opacity: isActive ? 1 : 0 }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : TRANSITION_DUR,
              ease: "easeInOut",
            }}
            style={{ zIndex: isActive ? 1 : 0 }}
            aria-hidden={!isActive}
          >
            <motion.div
              className="absolute inset-0 h-full w-full will-change-transform"
              initial={prefersReducedMotion ? {} : kb.initial}
              animate={
                isActive && !prefersReducedMotion ? { ...kb.animate } : {}
              }
              transition={
                prefersReducedMotion
                  ? {}
                  : {
                      duration: SLIDE_DURATION / 1000 + TRANSITION_DUR,
                      ease: "linear",
                    }
              }
            >
              <Image
                src={slide.image}
                alt={slide.eyebrow}
                fill
                priority={i === 0}
                sizes="100vw"
                className="object-cover object-center"
              />
            </motion.div>
          </motion.div>
        );
      })}

      {/* ── Overlays (top-to-bottom + left-to-right + solid dark top) ── */}
      <div className="absolute inset-x-0 top-0 z-10 h-32 bg-gradient-to-b from-black/80 to-transparent" />
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/75 via-black/55 to-black/25" />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
      <div className="absolute inset-0 z-10 bg-black/30" />

      {/* ── Slide Content ─────────────────────────────────────────────── */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 pt-28 pb-24 md:px-8">
        <AnimatePresence mode="wait">
          {slides.map((slide, i) => {
            const EyebrowIcon = slide.eyebrowIcon;
            const isActive = i === current;
            if (!isActive) return null;
            return (
              <motion.div
                key={i}
                className="absolute inset-0 flex items-center px-4 md:px-8 pt-32 pb-24"
                aria-hidden={!isActive}
              >
                <div className="max-w-4xl">
                  {/* Eyebrow */}
                  <motion.span
                    className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: easing, delay: 0.1 }}
                  >
                    <EyebrowIcon className="h-3.5 w-3.5" />
                    {slide.eyebrow}
                  </motion.span>

                  {/* Heading */}
                  <motion.h1
                    className="mt-6 font-heading text-4xl font-bold leading-tight text-balance text-white sm:text-5xl lg:text-6xl"
                    variants={contentVariants}
                    initial="hidden"
                    animate="show"
                    transition={{ duration: 0.8, ease: easing, delay: 0.2 }}
                  >
                    {slide.heading}
                  </motion.h1>

                  {/* Subheading */}
                  <motion.p
                    className="mt-6 max-w-xl text-lg leading-relaxed text-white/80"
                    variants={contentVariants}
                    initial="hidden"
                    animate="show"
                    transition={{ duration: 0.75, ease: easing, delay: 0.32 }}
                  >
                    {slide.subheading}
                  </motion.p>

                  {/* CTAs */}
                  <motion.div
                    className="mt-8 flex flex-col gap-3 sm:flex-row"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: easing, delay: 0.44 }}
                  >
                    <Link href="#contact">
                      <Button
                        size="lg"
                        className="bg-primary text-white hover:bg-[#22aa7d] shadow-lg shadow-primary/30 focus-visible:ring-primary/40 w-full sm:w-auto flex items-center gap-2"
                      >
                        Get Free Consultation
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Link href="#contact">
                      <Button
                        size="lg"
                        variant="outline"
                        className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white hover:border-white/50 w-full sm:w-auto"
                      >
                        Request Project Quote
                      </Button>
                    </Link>
                  </motion.div>

                  {/* Stats bar */}
                  <motion.div
                    className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-white/15 pt-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{
                      duration: 0.65,
                      ease: "easeOut",
                      delay: 0.58,
                    }}
                  >
                    {slide.stats.map(({ icon: Icon, label }) => (
                      <div
                        key={label}
                        className="flex flex-col items-start gap-2"
                      >
                        <Icon className="h-6 w-6 text-primary" />
                        <span className="text-sm font-medium text-white/90">
                          {label}
                        </span>
                      </div>
                    ))}
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Spacer so the section has the right height */}
        <div className="invisible max-w-2xl pt-32">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 text-xs">
            &nbsp;
          </span>
          <h1 className="mt-6 font-heading text-4xl sm:text-5xl lg:text-6xl">
            &nbsp;
          </h1>
          <p className="mt-6 text-lg">&nbsp;</p>
          <div className="mt-8 flex gap-3">
            <span className="h-9 px-4">&nbsp;</span>
          </div>
          <div className="mt-12 grid grid-cols-3 gap-4 border-t border-transparent pt-8">
            <div className="h-12">&nbsp;</div>
          </div>
        </div>
      </div>

      {/* ── Slide Controls ────────────────────────────────────────────── */}
      <div className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 items-center gap-4">
        <button
          onClick={prev}
          aria-label="Previous slide"
          className="flex cursor-pointer h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-sm transition-colors hover:bg-primary/80 hover:border-primary"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div
          className="flex items-center gap-2.5"
          role="tablist"
          aria-label="Slide indicators"
        >
          {slides.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === current}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => goTo(i)}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                i === current
                  ? "w-8 bg-primary"
                  : "w-2 bg-white/40 hover:bg-white/70",
              )}
            />
          ))}
        </div>

        <button
          onClick={next}
          aria-label="Next slide"
          className="flex cursor-pointer h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-sm transition-colors hover:bg-primary/80 hover:border-primary"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
