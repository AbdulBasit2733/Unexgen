"use client";

import Image from "next/image";
import { ArrowRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const slides = [
  {
    image: "/images/solar-hero-1.png",
    title: "Solar power for industry.",
    label: "Solar EPC",
    description:
      "Solar consultation, rooftop installation and system integration for industrial facilities.",
  },
  {
    image: "/images/solar-hero-2.png",
    title: "Cooling for your operation.",
    label: "Industrial cooling",
    description:
      "HVAC systems, chillers and ventilation engineered around your operating needs.",
  },
  {
    image: "/images/solar-hero-3.png",
    title: "Solar-powered cold storage.",
    label: "Cold storage",
    description:
      "Explore solar-integrated refrigeration and insulated storage for your facility.",
  },
  {
    image: "/images/solar-hero-4.png",
    title: "Energy that works smarter.",
    label: "Thermal storage",
    description:
      "Bring thermal energy storage and solar generation together with practical engineering guidance.",
  },
] as const;

export function HeroBackground() {
  const host = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState<number[]>([0]);
  const [failed, setFailed] = useState<number[]>([]);
  const [paused, setPaused] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const motion = () => setReduced(media.matches);
    const visibility = () => setPageVisible(!document.hidden);
    motion();
    visibility();
    const frame = requestAnimationFrame(() => setMounted(true));
    media.addEventListener("change", motion);
    document.addEventListener("visibilitychange", visibility);
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    if (host.current) observer.observe(host.current);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      media.removeEventListener("change", motion);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    slides.forEach((slide, i) => {
      if (!i) return;
      const img = new window.Image();
      img.src = slide.image;
      img.onload = () => {
        void img
          .decode()
          .catch(() => {})
          .then(() => {
            if (!cancelled) setReady((items) => [...items, i]);
          });
      };
      img.onerror = () => {
        if (!cancelled) setFailed((items) => [...items, i]);
      };
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (paused || focused || hovered || reduced || !visible || !pageVisible)
      return;
    const timer = window.setTimeout(
      () => {
        for (let step = 1; step < slides.length; step++) {
          const next = (index + step) % slides.length;
          if (ready.includes(next) && !failed.includes(next)) {
            setIndex(next);
            break;
          }
        }
      },
      5000 + Math.min(slides[index].title.length * 28, 1400),
    );
    return () => clearTimeout(timer);
  }, [
    index,
    ready,
    failed,
    paused,
    focused,
    hovered,
    reduced,
    visible,
    pageVisible,
  ]);

  return (
    <section
      ref={host}
      id="home"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
      className="relative isolate overflow-hidden bg-surface text-primary"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-surface">
        {slides.map(
          (slide, i) =>
            (i === 0 || ready.includes(i)) && (
              <Image
                key={slide.image}
                src={slide.image}
                alt=""
                fill
                priority={i === 0}
                sizes="100vw"
                onError={() => setFailed((items) => [...items, i])}
                className={`z-0 object-cover transition-opacity duration-[1400ms] motion-reduce:transition-none ${index === i && !failed.includes(i) ? "opacity-100" : "opacity-0"}`}
              />
            ),
        )}
        <div className="hero-light-scrim absolute inset-0 z-10" />
        {/* <div className="hero-blueprint-overlay absolute inset-0 z-20" /> */}
      </div>
      <div className="mx-auto flex min-h-[min(820px,calc(100svh-80px))] w-full max-w-[1040px] flex-col items-center justify-center px-5 pb-10 pt-16 text-center md:px-8 md:pb-12 md:pt-20">
        <p
          className={`mb-5 inline-flex min-h-10 items-center gap-3 rounded-full border border-outline-variant bg-surface/80 px-4 text-sm font-medium text-on-surface-variant ${mounted && !reduced ? "hero-stagger-enter" : ""}`}
          style={mounted && !reduced ? { animationDelay: "100ms" } : undefined}
        >
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-lime-accent"
          />
          Solar consultation and engineering in India
        </p>
        <div className="grid w-full min-w-0 items-center">
          {slides.map((slide, i) => (
            <div
              key={slide.title}
              aria-hidden={index !== i}
              inert={index !== i}
              className={`col-start-1 row-start-1 min-w-0 transition-opacity duration-300 motion-reduce:transition-none ${index === i ? "visible opacity-100" : "invisible opacity-0"}`}
            >
              {index === i ? (
                <h1
                  aria-label={`Engineering solutions. ${slide.title}`}
                  className="min-w-0 break-words font-display text-[clamp(2.25rem,5vw,4.5rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-primary"
                >
                  <span className="block">Engineering solutions.</span>
                  <span
                    aria-hidden="true"
                    className="block text-primary"
                    key={`${i}-${mounted}-${reduced}`}
                  >
                    {Array.from(slide.title).map((letter, n) => (
                      <span
                        key={n}
                        className={
                          mounted && !reduced ? "hero-type-letter" : undefined
                        }
                        style={
                          mounted && !reduced
                            ? { animationDelay: `${Math.min(n * 28, 1400)}ms` }
                            : undefined
                        }
                      >
                        {letter}
                      </span>
                    ))}
                  </span>
                </h1>
              ) : (
                <p
                  aria-hidden="true"
                  className="min-w-0 break-words font-display text-[clamp(2.25rem,5vw,4.5rem)] font-semibold leading-[1.08] tracking-[-0.035em]"
                >
                  <span className="block">Engineering solutions.</span>
                  <span className="block">{slide.title}</span>
                </p>
              )}
              <p
                key={`${i}-${mounted}-${reduced}`}
                className={`mx-auto mt-6 max-w-[60ch] text-base leading-7 text-on-surface md:text-lg ${mounted && !reduced && index === i ? "hero-stagger-enter" : ""}`}
                style={
                  mounted && !reduced && index === i
                    ? {
                        animationDelay: `${Math.min(slide.title.length * 28, 1400)}ms`,
                      }
                    : undefined
                }
              >
                {slide.description}
              </p>
            </div>
          ))}
        </div>
        <p
          className={`mt-5 max-w-[70ch] text-sm leading-6 text-on-surface-variant ${mounted && !reduced ? "hero-stagger-enter" : ""}`}
          style={mounted && !reduced ? { animationDelay: "1200ms" } : undefined}
        >
          Solar EPC &nbsp; / &nbsp; Industrial cooling &nbsp; / &nbsp; Thermal
          storage &nbsp; / &nbsp; Green cold storage
        </p>
        <div className="mt-8 flex w-full flex-wrap justify-center gap-3">
          <a
            href="#contact"
            className="inline-flex min-h-[54px] items-center justify-center gap-3 rounded-full bg-primary px-7 py-3 text-sm font-medium text-on-primary transition-colors hover:bg-deep-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary max-sm:w-full"
          >
            Talk to an engineer{" "}
            <span className="inline-flex size-7 items-center justify-center rounded-full bg-lime-accent text-on-lime-accent">
              <ArrowRight size={16} aria-hidden="true" />
            </span>
          </a>
          <a
            href="#solutions"
            className="inline-flex min-h-[54px] items-center justify-center rounded-full border border-primary/30 bg-surface/80 px-7 py-3 text-sm font-medium text-primary transition-colors hover:bg-sage-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary max-sm:w-full"
          >
            Explore our solutions
          </a>
        </div>
        <div className="mt-10 grid w-full max-w-[680px] grid-cols-3 rounded-lg border border-outline-variant bg-surface/85 px-2 py-5">
          <div
            className={`px-2 ${mounted && !reduced ? "hero-stagger-enter" : ""}`}
            style={
              mounted && !reduced ? { animationDelay: "1400ms" } : undefined
            }
          >
            <strong className="block text-base font-semibold text-primary md:text-xl">
              Solar EPC
            </strong>
            <span className="mt-2 block text-xs text-on-surface-variant">
              Consultation & installation
            </span>
          </div>
          <div
            className={`border-l border-outline-variant px-2 ${mounted && !reduced ? "hero-stagger-enter" : ""}`}
            style={
              mounted && !reduced ? { animationDelay: "1550ms" } : undefined
            }
          >
            <strong className="block text-base font-semibold text-primary md:text-xl">
              Cooling
            </strong>
            <span className="mt-2 block text-xs text-on-surface-variant">
              HVAC & cold storage
            </span>
          </div>
          <div
            className={`border-l border-outline-variant px-2 ${mounted && !reduced ? "hero-stagger-enter" : ""}`}
            style={
              mounted && !reduced ? { animationDelay: "1700ms" } : undefined
            }
          >
            <strong className="block text-base font-semibold text-primary md:text-xl">
              Storage
            </strong>
            <span className="mt-2 block text-xs text-on-surface-variant">
              Thermal energy systems
            </span>
          </div>
        </div>
        {mounted && (
          <div
            className="mt-10 flex w-full max-w-[680px] items-end gap-3"
            role="group"
            aria-label="Hero slideshow controls"
            onKeyDown={(e) => {
              if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
              e.preventDefault();
              const direction = e.key === "ArrowRight" ? 1 : -1;
              for (let n = 1; n < slides.length; n++) {
                const next =
                  (index + direction * n + slides.length) % slides.length;
                if (ready.includes(next) && !failed.includes(next)) {
                  setPaused(true);
                  setIndex(next);
                  break;
                }
              }
            }}
          >
            <div className="grid min-w-0 flex-1 grid-cols-4 gap-2 md:gap-4">
              {slides.map((slide, i) => (
                <button
                  key={slide.label}
                  type="button"
                  aria-label={`Show ${slide.label}`}
                  aria-current={i === index ? "true" : undefined}
                  disabled={failed.includes(i) || !ready.includes(i)}
                  onClick={() => {
                    setPaused(true);
                    setIndex(i);
                  }}
                  className="min-h-11 min-w-0 text-left text-[11px] font-medium leading-tight text-on-surface-variant transition-colors aria-[current=true]:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:text-xs"
                >
                  <span className="mb-2 block h-[3px] rounded-full bg-outline-variant">
                    <span
                      key={`${i}-${index}-${paused}-${focused}-${hovered}-${visible}-${pageVisible}`}
                      className={`block h-full origin-left rounded-full ${i === index ? "bg-lime-accent" : "bg-transparent"} ${i === index && !reduced ? "hero-slide-progress" : ""}`}
                      style={
                        i === index && !reduced
                          ? {
                              animationDuration: `${5000 + Math.min(slides[index].title.length * 28, 1400)}ms`,
                              animationPlayState:
                                paused ||
                                focused ||
                                hovered ||
                                !visible ||
                                !pageVisible
                                  ? "paused"
                                  : "running",
                            }
                          : undefined
                      }
                    />
                  </span>
                  {slide.label}
                </button>
              ))}
            </div>
            {!reduced && (
              <button
                type="button"
                onClick={() => setPaused((v) => !v)}
                aria-label={paused ? "Play slideshow" : "Pause slideshow"}
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-outline-variant bg-surface/90 text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {paused ? (
                  <Play size={16} aria-hidden="true" />
                ) : (
                  <Pause size={16} aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        )}
        <p className="mt-4 text-xs text-on-surface-variant">
          Illustrative imagery
        </p>
      </div>
    </section>
  );
}
