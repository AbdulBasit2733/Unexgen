"use client";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  X,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { services, serviceName } from "@/lib/services";
import { ServiceCards } from "./service-cards";
import {
  solarSolutions as solutions,
  metrics,
  solutionPath,
} from "@/lib/solar";
import { Calculator, type Draft } from "./forms";
gsap.registerPlugin(useGSAP, ScrollTrigger);
// Alternate solar and sustainability services without changing calculator indexes.
const slides = solutions.flatMap((solar, index) => [solar, services[index]]);
const image = (name: string) => "/images/" + name + ".webp";
function Building({ i }: { i: number }) {
  return (
    <svg
      className="building"
      viewBox="0 0 104 76"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <g className="solution-sun" stroke="var(--orange)">
        <circle cx="20" cy="18" r="7" fill="var(--orange)" />
        <path d="M20 4v3M6 18h3M31 18h3M10 8l2 2m16 0 2-2M10 28l2-2" />
      </g>
      <path d="M3 68h98" />
      <path
        fill="var(--paper)"
        d={
          [
            "M11 68V42L33 20H71L93 42V68ZM5 45L33 17H71L99 45H61L33 17M55 45V68M26 68V50H39V68M65 52H83V61H65ZM74 52V61M30 37H36",
            "M16 68V35L47 24L84 32V68ZM47 24V68M24 39V44M32 36V41M40 33V38M24 49V54M32 46V51M40 43V48M24 59V63M32 56V61M40 53V58M55 68V40L95 48V68ZM64 68V50L86 54V68M75 52V68",
            "M78 49L81 12H90L93 49ZM8 68V47L32 31V47L56 31V47L80 31V47H96V68ZM16 54H26V60H16ZM33 54H43V60H33ZM50 54H60V60H50ZM69 68V54H87V68M69 59H87",
          ][i]
        }
      />
      <path
        className="roof-panels"
        stroke="var(--orange)"
        d={
          [
            "M42 21H69L89 41H62ZM51 21L71 41M60 21L80 41M52 31H79",
            "M40 18L48 6L87 14L79 26ZM53 21L61 9M66 23L74 11M44 12L83 20M48 20V23M75 26V29",
            "M8 43L29 29M32 43L53 29M56 43L77 29M15 36L22 36M39 36H46M63 36H70M82 17H89",
          ][i]
        }
      />
    </svg>
  );
}
export function Numbers() {
  const values = metrics.filter((m) => m.value !== null);
  return values.length ? (
    <section className="stats">
      <div className="wrap">
        <h2 className="label">Unexgen in numbers</h2>
        <div className="departments">
          {values.map((m) => (
            <div key={m.label}>
              <strong data-count={m.value}>{m.value}</strong>
              {m.unit}
              <p>{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  ) : null;
}
type Panel = "gallery" | "project" | "estimate";
export function Showcase() {
  const hero = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [canPlay, setCanPlay] = useState(false);
  const [ready, preload] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => preload(true), 4500);
    return () => clearTimeout(timer);
  }, []);
  const [slide, change] = useState(0),
    [panel, set] = useState<Panel | null>(null),
    [index, select] = useState(0),
    [filter, filterBy] = useState("All");
  const touch = useRef(0),
    origin = useRef<HTMLElement | null>(null),
    draft = useRef<Draft | null>(null);
  const s = solutions[index],
    current = slides[slide];
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const update = () =>
      setCanPlay(visible && !document.hidden && !motion.matches);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    if (hero.current) observer.observe(hero.current);
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  const playing = canPlay && !paused && !panel;
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => change((slide + 1) % slides.length), 6000);
    return () => clearTimeout(timer);
  }, [playing, slide]);
  function open(p: Panel, i = 0) {
    if (!panel) origin.current = document.activeElement as HTMLElement;
    select(i);
    set(p);
  }
  function quote(data: Draft) {
    draft.current = data;
    set(null);
  }
  function step(d: number) {
    preload(true);
    change((v) => (v + d + slides.length) % slides.length);
  }
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".hero img", {
        scale: 1.04,
        duration: 1.1,
        ease: "power3.out",
      });
      for (const el of document.querySelectorAll(
        "main section:not(.hero) .label,.projects button,#about figure",
      )) {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 98%", once: true },
        });
      }
      gsap.from("#about h2 span", {
        opacity: 0.68,
        stagger: 0.13,
        scrollTrigger: { trigger: "#about", start: "top 85%", once: true },
      });
      document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) =>
        gsap.from(el, {
          innerText: 0,
          snap: { innerText: 0.01 },
          duration: 1,
          scrollTrigger: { trigger: el, once: true },
        }),
      );
    });
    return () => mm.revert();
  }, []);
  useGSAP(
    () => {
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
        gsap.from(".headline .label,.headline span,.headline p", {
          y: 16,
          opacity: 0.1,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
        });
    },
    { dependencies: [slide], revertOnUpdate: true },
  );
  const card = (i: number) => (
    <button key={i} onClick={() => open("project", i)}>
      <Image
        fill
        sizes="(max-width: 740px) 100vw, 55vw"
        src={image(solutions[i].image)}
        alt=""
      />
      <span>
        {solutions[i].type} rooftop <ArrowUpRight />
      </span>
    </button>
  );
  return (
    <>
      <section
        ref={hero}
        className="hero"
        aria-label="Solar and sustainability solutions slideshow"
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = touch.current - e.changedTouches[0].clientX;
          if (Math.abs(dx) > 60) step(Math.sign(dx));
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
      >
        {slides.map(
          (item, i) =>
            (!i || ready || slide !== 0) && (
              <picture
                className={slide === i ? "visible" : ""}
                key={item.image}
              >
                {!i && (
                  <source media="(max-width:740px)" srcSet={image("mobile")} />
                )}
                <Image
                  unoptimized={!i}
                  sizes="100vw"
                  fill
                  fetchPriority={i === slide ? "high" : "low"}
                  loading="eager"
                  src={image(item.image)}
                  alt=""
                />
              </picture>
            ),
        )}
        <div className="wrap">
          <div
            className="headline"
            data-slide={slide}
            aria-live={playing ? "off" : "polite"}
            key={slide}
          >
            <div className="label">{serviceName(current.type)}</div>
            <h1>
              <span>{current.title[0]}</span>
              <span>
                {current.title[1]}
                <em>.</em>
              </span>
            </h1>
            <p>{current.intro}</p>
          </div>
          <div className="actions">
            {"steps" in current ? (
              <>
                <Link className="pill" href={solutionPath(current)}>
                  Explore solution <ArrowUpRight />
                </Link>
                <Link
                  className="link"
                  href={solutionPath(current) + "#contact"}
                >
                  Get a quote
                </Link>
              </>
            ) : (
              <>
                <button
                  className="pill"
                  onClick={() => open("estimate", solutions.indexOf(current))}
                >
                  Estimate my savings <ArrowUpRight />
                </button>
                <a className="link" href="#projects">
                  View projects
                </a>
              </>
            )}
          </div>
          <div className="controls">
            <button
              className="autoplay"
              aria-label={paused ? "Play slideshow" : "Pause slideshow"}
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? <Play size={18} /> : <Pause size={18} />}
            </button>
            <button aria-label="Previous slide" onClick={() => step(-1)}>
              <ChevronLeft />
            </button>
            {String(slide + 1).padStart(2, "0")} /{" "}
            {String(slides.length).padStart(2, "0")}
            <button aria-label="Next slide" onClick={() => step(1)}>
              <ChevronRight />
            </button>
          </div>
        </div>
      </section>
      <section id="solutions">
        <div className="wrap">
          <h2 className="label">Solar solutions</h2>
          <div className="services">
            {solutions.map((item, i) => (
              <Link id={item.image} key={item.type} href={solutionPath(item)}>
                <Building i={i} />
                <span>{item.type}</span>
                <ArrowUpRight className="solution-arrow" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <ServiceCards />
      <section id="projects">
        <div className="wrap">
          <p className="label">Projects</p>
          <div className="row">
            <h2>Rooftop solar in practice.</h2>
            <button
              className="link"
              onClick={() => {
                filterBy("All");
                open("gallery");
              }}
            >
              All projects <ArrowUpRight />
            </button>
          </div>
          <div className="projects">
            {card(2)}
            {card(1)}
          </div>
          <small>
            Illustrative rooftop designs. Actual installations depend on a site
            survey.
          </small>
        </div>
      </section>
      <Dialog.Root
        open={!!panel}
        onOpenChange={(v) => {
          if (!v) set(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="shade" />
          <Dialog.Content
            className="dialog"
            aria-describedby={undefined}
            onCloseAutoFocus={(e) => {
              e.preventDefault();
              if (draft.current) {
                window.dispatchEvent(
                  new CustomEvent("quote", { detail: draft.current }),
                );
                draft.current = null;
              } else origin.current?.focus();
            }}
          >
            <div className="dialog-heading">
              <Dialog.Close aria-label="Close">
                <X />
              </Dialog.Close>
              <Dialog.Title>
                {panel === "estimate"
                  ? "Estimate my savings"
                  : panel === "gallery"
                    ? "All projects"
                    : s.type + " rooftop"}
              </Dialog.Title>
            </div>
            {panel === "estimate" ? (
              <Calculator index={index} quote={quote} />
            ) : panel === "gallery" ? (
              <>
                <p>Illustrative solar designs by property type</p>
                <div className="filters">
                  {["All", ...solutions.map((x) => x.type)].map((t) => (
                    <button
                      key={t}
                      aria-pressed={filter === t}
                      onClick={() => filterBy(t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <div className="projects">
                  {solutions.map(
                    (item, i) =>
                      (filter === "All" || filter === item.type) && card(i),
                  )}
                </div>
              </>
            ) : (
              <>
                <Image
                  src={image(s.image)}
                  width={740}
                  height={400}
                  alt="Illustrative solar project"
                />
                <p>
                  {s.description} {s.system}
                </p>
                <Image
                  src={image(s.detailImage)}
                  width={740}
                  height={400}
                  alt="Alternative rooftop layout"
                />
                <small>Illustrative design</small>
                <p>{s.challenge}</p>
                <h3>How installation works</h3>
                <ol>
                  <li>Survey the roof and review electricity bills.</li>
                  <li>Plan the array, mounting and electrical protection.</li>
                  <li>Install, test and commission the system.</li>
                </ol>
                <button
                  className="pill"
                  onClick={() =>
                    quote({
                      property: s.type,
                      message:
                        "I would like a quote for a " +
                        s.type.toLowerCase() +
                        " rooftop system.",
                    })
                  }
                >
                  Request a quote <ArrowUpRight />
                </button>
                <button className="link" onClick={() => set("gallery")}>
                  All projects
                </button>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
