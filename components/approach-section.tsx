"use client";
import { CheckCircle2, Compass } from "lucide-react";
import { useAccessibleTabs } from "./homepage-tabs";

const approachPaths = [
  {
    id: "guide",
    tabId: "proc-tab-guide",
    panelId: "proc-panel-guide",
    label: "I need engineering guidance",
    icon: Compass,
    steps: [
      {
        title: "1. Initial consultation",
        detail: "Discuss operational goals, capacity, and site constraints.",
      },
      {
        title: "2. Facility assessment",
        detail: "Evaluate existing utilities, thermal loads, and layout.",
      },
      {
        title: "3. Preliminary calculations",
        detail: "Model cooling capacity, airflow, and solar sizing.",
      },
      {
        title: "4. System recommendations",
        detail: "Select optimal HVAC, cold storage, or energy architecture.",
      },
      {
        title: "5. Project planning",
        detail: "Define engineering scope, fabrication, and execution timeline.",
      },
      {
        title: "6. Technical support",
        detail: "Guided engineering support through commissioning.",
      },
    ],
  },
  {
    id: "clear",
    tabId: "proc-tab-clear",
    panelId: "proc-panel-clear",
    label: "I know what I need",
    icon: CheckCircle2,
    steps: [
      {
        title: "1. Requirement assessment",
        detail: "Review your technical specifications and project brief.",
      },
      {
        title: "2. Technical feasibility",
        detail: "Validate load tolerances, space, and power integration.",
      },
      {
        title: "3. Equipment selection",
        detail: "Match chillers, ducting, or storage units to specs.",
      },
      {
        title: "4. Engineering proposal",
        detail: "Deliver itemized technical scope and commercial proposal.",
      },
      {
        title: "5. Manufacturing & implementation",
        detail: "Custom fabrication, installation, and system integration.",
      },
      {
        title: "6. Testing & commissioning",
        detail: "Verify system performance and operational readiness.",
      },
    ],
  },
] as const;

export function ApproachSection() {
  const { active, setActive, register, onKeyDown } = useAccessibleTabs(
    approachPaths.length,
  );
  return (
    <section
      id="approach"
      data-scroll-state="customer-journey-transitions"
      className="py-16 lg:py-24 bg-surface"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 md:px-8">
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
              {approachPaths.map((path, index) => {
                const Icon = path.icon;
                const selected = active === index;
                return (
                  <button
                    key={path.id}
                    ref={(el) => register(index, el)}
                    onClick={() => setActive(index)}
                    onKeyDown={(e) => onKeyDown(e, index)}
                    type="button"
                    role="tab"
                    id={path.tabId}
                    aria-selected={selected}
                    aria-controls={path.panelId}
                    tabIndex={selected ? 0 : -1}
                    className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 py-2 font-label text-label-lg transition-colors duration-150 motion-reduce:transition-none ${
                      selected
                        ? "bg-lime-accent text-on-lime-accent"
                        : "bg-primary text-on-primary hover:bg-sage-surface hover:text-primary"
                    }`}
                  >
                    <Icon size={18} aria-hidden="true" />
                    <span data-design-text-token="label-lg">{path.label}</span>
                  </button>
                );
              })}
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

            {approachPaths.map((path, index) => (
              <div
                key={path.id}
                id={path.panelId}
                role="tabpanel"
                aria-labelledby={path.tabId}
                className={
                  active === index
                    ? "proc-panel lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md motion-safe:animate-[commitment-panel-enter_250ms_ease-out]"
                    : "hidden"
                }
              >
                {path.steps.map((step) => (
                  <div
                    key={step.title}
                    className="rounded-lg bg-primary p-gutter-lg flex flex-col gap-gutter-xs"
                  >
                    <h3
                      data-design-text-token="body-lg"
                      className="font-body text-body-lg font-medium text-lime-accent"
                    >
                      {step.title}
                    </h3>
                    <p
                      data-design-text-token="body-sm"
                      className="font-body text-body-sm text-on-primary"
                    >
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
