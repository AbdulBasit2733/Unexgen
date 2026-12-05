"use client";
import { useAccessibleTabs } from "./homepage-tabs";
import { useRef } from "react";
import { useScroll, useMotionValueEvent } from "motion/react";

export function CommitmentsSection() {
  const { active, setActive, register, onKeyDown } = useAccessibleTabs(3);
  const commitmentsRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: commitmentsRef,
    offset: ["start start", "end end"],
  });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (
      matchMedia(
        "(min-width:1024px) and (prefers-reduced-motion:no-preference)",
      ).matches
    )
      setActive(Math.min(2, Math.floor(Math.max(0, Math.min(0.999, p)) * 3)));
  });
  return (
    <section
      id="commitments"
      ref={commitmentsRef}
      className="py-16 lg:py-24 bg-sage-surface"
    >
      <div className="commitments-scroll-stage">
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-gutter-xl commitments-scroll-inner">
          <div className="flex flex-col gap-gutter-md">
            <h2
              data-design-text-token="display-md"
              className="font-display text-display-md-mobile lg:text-display-md text-primary"
            >
              Engineering you can depend on.
            </h2>

            <div
              data-component-id="tabs-horizontal"
              data-component-type="tabs"
              data-component-variant="horizontal"
              className="flex flex-col gap-gutter-xl"
            >
              <div
                role="tablist"
                aria-label="Engineering commitments"
                className="inline-flex items-center gap-gutter-sm"
              >
                <button
                  ref={(el) => register(0, el)}
                  onClick={() => setActive(0)}
                  onKeyDown={(e) => onKeyDown(e, 0)}
                  role="tab"
                  id="tab-garantie-1"
                  aria-selected={active === 0}
                  aria-controls="panel-garantie-1"
                  tabIndex={active === 0 ? 0 : -1}
                  className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full px-4 py-2 font-label text-label-lg transition-colors duration-150 motion-reduce:transition-none ${active === 0 ? "bg-primary text-on-primary" : "bg-surface text-primary border border-outline-variant hover:bg-sage-surface"}`}
                >
                  <span data-design-text-token="label-lg">01</span>
                </button>

                <button
                  ref={(el) => register(1, el)}
                  onClick={() => setActive(1)}
                  onKeyDown={(e) => onKeyDown(e, 1)}
                  role="tab"
                  id="tab-garantie-2"
                  aria-selected={active === 1}
                  aria-controls="panel-garantie-2"
                  tabIndex={active === 1 ? 0 : -1}
                  className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full px-4 py-2 font-label text-label-lg transition-colors duration-150 motion-reduce:transition-none ${active === 1 ? "bg-primary text-on-primary" : "bg-surface text-primary border border-outline-variant hover:bg-sage-surface"}`}
                >
                  <span data-design-text-token="label-lg">02</span>
                </button>

                <button
                  ref={(el) => register(2, el)}
                  onClick={() => setActive(2)}
                  onKeyDown={(e) => onKeyDown(e, 2)}
                  role="tab"
                  id="tab-garantie-3"
                  aria-selected={active === 2}
                  aria-controls="panel-garantie-3"
                  tabIndex={active === 2 ? 0 : -1}
                  className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full px-4 py-2 font-label text-label-lg transition-colors duration-150 motion-reduce:transition-none ${active === 2 ? "bg-primary text-on-primary" : "bg-surface text-primary border border-outline-variant hover:bg-sage-surface"}`}
                >
                  <span data-design-text-token="label-lg">03</span>
                </button>
              </div>

              <div
                role="tabpanel"
                id="panel-garantie-1"
                aria-labelledby="tab-garantie-1"
                tabIndex={0}
                className={
                  active === 0
                    ? "garantie-panel motion-safe:animate-[commitment-panel-enter_250ms_ease-out]"
                    : "hidden"
                }
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
                  <div className="lg:col-span-6 flex flex-col gap-gutter-md">
                    <h3
                      data-design-text-token="headline-md"
                      className="font-headline text-headline-md text-primary"
                    >
                      01. Technical clarity before execution.
                    </h3>

                    <p
                      data-design-text-token="body-md"
                      className="font-body text-body-md text-on-surface max-w-prose"
                    >
                      We help define project requirements, technical
                      considerations and suitable engineering approaches.
                    </p>
                  </div>

                  <div className="lg:col-span-5 lg:col-start-8">
                    <p
                      data-design-text-token="headline-sm"
                      className="font-headline text-headline-sm text-primary text-balance"
                    >
                      Clear engineering specifications before fabrication or
                      installation begins.
                    </p>
                  </div>
                </div>
              </div>

              <div
                role="tabpanel"
                id="panel-garantie-2"
                aria-labelledby="tab-garantie-2"
                tabIndex={0}
                className={
                  active === 1
                    ? "garantie-panel motion-safe:animate-[commitment-panel-enter_250ms_ease-out]"
                    : "hidden"
                }
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
                  <div className="lg:col-span-6 flex flex-col gap-gutter-md">
                    <h3
                      data-design-text-token="headline-md"
                      className="font-headline text-headline-md text-primary"
                    >
                      02. Quality-focused execution, engineered around load.
                    </h3>

                    <p
                      data-design-text-token="body-md"
                      className="font-body text-body-md text-on-surface max-w-prose"
                    >
                      Our approach emphasizes appropriate system selection,
                      coordinated implementation and engineering quality.
                    </p>
                  </div>

                  <div className="lg:col-span-5 lg:col-start-8">
                    <p
                      data-design-text-token="headline-sm"
                      className="font-headline text-headline-sm text-primary text-balance"
                    >
                      Every subsystem is selected and integrated around
                      operational requirements.
                    </p>
                  </div>
                </div>
              </div>

              <div
                role="tabpanel"
                id="panel-garantie-3"
                aria-labelledby="tab-garantie-3"
                tabIndex={0}
                className={
                  active === 2
                    ? "garantie-panel motion-safe:animate-[commitment-panel-enter_250ms_ease-out]"
                    : "hidden"
                }
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
                  <div className="lg:col-span-6 flex flex-col gap-gutter-md">
                    <h3
                      data-design-text-token="headline-md"
                      className="font-headline text-headline-md text-primary"
                    >
                      03. Integrated project support from brief to handover.
                    </h3>

                    <p
                      data-design-text-token="body-md"
                      className="font-body text-body-md text-on-surface max-w-prose"
                    >
                      From initial consultation to commissioning, we support
                      customers according to their agreed project requirements.
                    </p>
                  </div>

                  <div className="lg:col-span-5 lg:col-start-8">
                    <p
                      data-design-text-token="headline-sm"
                      className="font-headline text-headline-sm text-primary text-balance"
                    >
                      Coordinated support across manufacturing, HVAC,
                      refrigeration, and solar systems.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
