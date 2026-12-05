"use client";
import { CheckCircle2, Compass } from "lucide-react";
import { useAccessibleTabs } from "./homepage-tabs";

export function ApproachSection() {
  const { active, setActive, register, onKeyDown } = useAccessibleTabs(2);
  return (
    <section
      id="approach"
      data-scroll-state="customer-journey-transitions"
      className="py-16 lg:py-24 bg-surface"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="relative rounded-lg bg-deep-pine text-on-deep-pine p-6 md:p-12 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md mb-10">
            <div
              data-component-id="tabs-with-icon"
              data-component-type="tabs"
              data-component-variant="with-icon"
              className="inline-flex flex-wrap items-center gap-gutter-sm"
              role="tablist"
              aria-label="Customer engineering journey"
            >
              <button
                ref={(el) => register(0, el)}
                onClick={() => setActive(0)}
                onKeyDown={(e) => onKeyDown(e, 0)}
                type="button"
                role="tab"
                id="proc-tab-guide"
                aria-selected={active === 0}
                aria-controls="proc-panel-guide"
                tabIndex={active === 0 ? 0 : -1}
                className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 py-2 font-label text-label-lg transition-colors duration-150 motion-reduce:transition-none ${active === 0 ? "bg-lime-accent text-on-lime-accent" : "bg-primary text-on-primary hover:bg-sage-surface hover:text-primary"}`}
              >
                <Compass size={18} aria-hidden="true" />

                <span data-design-text-token="label-lg">
                  I need engineering guidance
                </span>
              </button>

              <button
                ref={(el) => register(1, el)}
                onClick={() => setActive(1)}
                onKeyDown={(e) => onKeyDown(e, 1)}
                type="button"
                role="tab"
                id="proc-tab-clear"
                aria-selected={active === 1}
                aria-controls="proc-panel-clear"
                tabIndex={active === 1 ? 0 : -1}
                className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 py-2 font-label text-label-lg transition-colors duration-150 motion-reduce:transition-none ${active === 1 ? "bg-lime-accent text-on-lime-accent" : "bg-primary text-on-primary hover:bg-sage-surface hover:text-primary"}`}
              >
                <CheckCircle2 size={18} aria-hidden="true" />

                <span data-design-text-token="label-lg">
                  I know what I need
                </span>
              </button>
            </div>

            <a
              href="#contact"
              data-component-id="button-primary"
              data-component-type="button"
              data-component-variant="primary"
              className="inline-flex items-center justify-center rounded-full bg-lime-accent text-on-lime-accent px-6 py-3 font-label text-label-lg transition-colors duration-state-change hover:bg-mint-surface"
            >
              <span data-design-text-token="label-lg">
                Start Planning My Project
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <h2
                data-design-text-token="display-md"
                className="font-display text-display-md-mobile lg:text-display-md text-on-deep-pine text-balance"
              >
                Every great project begins with the right engineering.
              </h2>

              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-mint-surface text-pretty"
              >
                Whether you have detailed technical requirements or need
                guidance defining your project, our engineering approach helps
                you move from concept to execution.
              </p>
            </div>

            <div
              id="proc-panel-guide"
              role="tabpanel"
              aria-labelledby="proc-tab-guide"
              className={
                active === 0
                  ? "proc-panel lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md motion-safe:animate-[commitment-panel-enter_250ms_ease-out]"
                  : "hidden"
              }
            >
              <div className="rounded-lg bg-primary p-gutter-lg flex flex-col gap-gutter-xs">
                <h3
                  data-design-text-token="body-lg"
                  className="font-body text-body-lg font-medium text-lime-accent"
                >
                  1. Initial consultation
                </h3>

                <p
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-on-primary"
                >
                  Discuss operational goals, capacity, and site constraints.
                </p>
              </div>

              <div className="rounded-lg bg-primary p-gutter-lg flex flex-col gap-gutter-xs">
                <h3
                  data-design-text-token="body-lg"
                  className="font-body text-body-lg font-medium text-lime-accent"
                >
                  2. Facility assessment
                </h3>

                <p
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-on-primary"
                >
                  Evaluate existing utilities, thermal loads, and layout.
                </p>
              </div>

              <div className="rounded-lg bg-primary p-gutter-lg flex flex-col gap-gutter-xs">
                <h3
                  data-design-text-token="body-lg"
                  className="font-body text-body-lg font-medium text-lime-accent"
                >
                  3. Preliminary calculations
                </h3>

                <p
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-on-primary"
                >
                  Model cooling capacity, airflow, and solar sizing.
                </p>
              </div>

              <div className="rounded-lg bg-primary p-gutter-lg flex flex-col gap-gutter-xs">
                <h3
                  data-design-text-token="body-lg"
                  className="font-body text-body-lg font-medium text-lime-accent"
                >
                  4. System recommendations
                </h3>

                <p
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-on-primary"
                >
                  Select optimal HVAC, cold storage, or energy architecture.
                </p>
              </div>

              <div className="rounded-lg bg-primary p-gutter-lg flex flex-col gap-gutter-xs">
                <h3
                  data-design-text-token="body-lg"
                  className="font-body text-body-lg font-medium text-lime-accent"
                >
                  5. Project planning
                </h3>

                <p
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-on-primary"
                >
                  Define engineering scope, fabrication, and execution timeline.
                </p>
              </div>

              <div className="rounded-lg bg-primary p-gutter-lg flex flex-col gap-gutter-xs">
                <h3
                  data-design-text-token="body-lg"
                  className="font-body text-body-lg font-medium text-lime-accent"
                >
                  6. Technical support
                </h3>

                <p
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-on-primary"
                >
                  Guided engineering support through commissioning.
                </p>
              </div>
            </div>

            <div
              id="proc-panel-clear"
              role="tabpanel"
              aria-labelledby="proc-tab-clear"
              className={
                active === 1
                  ? "proc-panel  lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md motion-safe:animate-[commitment-panel-enter_250ms_ease-out]"
                  : "hidden"
              }
            >
              <div className="rounded-lg bg-primary p-gutter-lg flex flex-col gap-gutter-xs">
                <h3
                  data-design-text-token="body-lg"
                  className="font-body text-body-lg font-medium text-lime-accent"
                >
                  1. Requirement assessment
                </h3>

                <p
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-on-primary"
                >
                  Review your technical specifications and project brief.
                </p>
              </div>

              <div className="rounded-lg bg-primary p-gutter-lg flex flex-col gap-gutter-xs">
                <h3
                  data-design-text-token="body-lg"
                  className="font-body text-body-lg font-medium text-lime-accent"
                >
                  2. Technical feasibility
                </h3>

                <p
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-on-primary"
                >
                  Validate load tolerances, space, and power integration.
                </p>
              </div>

              <div className="rounded-lg bg-primary p-gutter-lg flex flex-col gap-gutter-xs">
                <h3
                  data-design-text-token="body-lg"
                  className="font-body text-body-lg font-medium text-lime-accent"
                >
                  3. Equipment selection
                </h3>

                <p
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-on-primary"
                >
                  Match chillers, ducting, or storage units to specs.
                </p>
              </div>

              <div className="rounded-lg bg-primary p-gutter-lg flex flex-col gap-gutter-xs">
                <h3
                  data-design-text-token="body-lg"
                  className="font-body text-body-lg font-medium text-lime-accent"
                >
                  4. Engineering proposal
                </h3>

                <p
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-on-primary"
                >
                  Deliver itemized technical scope and commercial proposal.
                </p>
              </div>

              <div className="rounded-lg bg-primary p-gutter-lg flex flex-col gap-gutter-xs">
                <h3
                  data-design-text-token="body-lg"
                  className="font-body text-body-lg font-medium text-lime-accent"
                >
                  5. Manufacturing &amp; implementation
                </h3>

                <p
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-on-primary"
                >
                  Custom fabrication, installation, and system integration.
                </p>
              </div>

              <div className="rounded-lg bg-primary p-gutter-lg flex flex-col gap-gutter-xs">
                <h3
                  data-design-text-token="body-lg"
                  className="font-body text-body-lg font-medium text-lime-accent"
                >
                  6. Testing &amp; commissioning
                </h3>

                <p
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-on-primary"
                >
                  Verify system performance and operational readiness.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
