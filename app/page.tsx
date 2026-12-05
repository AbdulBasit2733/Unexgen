"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { StitchMain } from "@/components/stitch-main";
import type {
  LabConfiguration,
  LabView,
} from "@/components/engineering-lab-scene";
import { salesEmail, whatsapp } from "@/lib/contact";

function setTabActive(tab: HTMLButtonElement) {
  const tablist = tab.closest('[role="tablist"]');
  if (!tablist) return;
  const targetId = tab.getAttribute("aria-controls");
  const isProcessTab = tab.classList.contains("proc-tab");

  tablist
    .querySelectorAll<HTMLButtonElement>('[role="tab"]')
    .forEach((item) => {
      const active = item === tab;
      item.setAttribute("aria-selected", String(active));
      item.tabIndex = active ? 0 : -1;
      if (isProcessTab) {
        item.classList.toggle("bg-lime-accent", active);
        item.classList.toggle("text-on-lime-accent", active);
        item.classList.toggle("bg-primary", !active);
        item.classList.toggle("text-on-primary", !active);
      } else {
        item.classList.toggle("bg-primary", active);
        item.classList.toggle("text-on-primary", active);
        item.classList.toggle("bg-surface", !active);
        item.classList.toggle("text-on-surface", !active);
        item.classList.toggle("border", !active);
        item.classList.toggle("border-outline-variant", !active);
      }
    });

  tablist.parentElement
    ?.querySelectorAll<HTMLElement>('[role="tabpanel"]')
    .forEach((panel) => {
      const active = panel.id === targetId;
      panel.classList.toggle("hidden", !active);
      if (active) {
        panel.classList.remove("guarantee-panel-enter");
        void panel.offsetHeight;
        panel.classList.add("guarantee-panel-enter");
      }
    });
}

function updateLabEstimates(loadFactor: number) {
  const read = (id: string, fallback: number) => {
    const field = document.getElementById(id) as HTMLInputElement | null;
    if (!field) return fallback;
    const value = field.valueAsNumber;
    if (!Number.isFinite(value)) return fallback;
    return Math.min(
      Number(field.max) || Infinity,
      Math.max(Number(field.min) || 0, value),
    );
  };
  const select = (id: string, fallback: string) =>
    (document.getElementById(id) as HTMLSelectElement | null)?.value ||
    fallback;

  const length = read("lab-length", 40);
  const width = read("lab-width", 25);
  const height = read("lab-height", 8);
  const floors = read("lab-floors", 1);
  const occupancy = read("lab-occupancy", 45);
  const equipment = read("lab-equipment", 6);
  const storage = read("lab-storage", 20);
  const hvac = select("lab-hvac", "Chilled Water + AHU");
  const solar = select("lab-solar", "Yes");
  const tes = select("lab-tes", "Integrated");

  const footprint = length * width;
  const area = footprint * floors;
  const volume = area * height;
  const coolingLoad = Math.round(
    area * loadFactor + occupancy * 0.12 + equipment * 1.5,
  );
  const airflow = coolingLoad * 400;
  const solarCapacity = solar === "Yes" ? Math.round(footprint * 0.1) : 0;
  const format = (value: number) => value.toLocaleString("en-IN");

  const results: Record<string, string> = {
    "res-area": format(area) + " m²",
    "res-volume": format(volume) + " m³",
    "res-cooling": format(coolingLoad) + " TR",
    "res-airflow": format(airflow) + " CFM",
    "res-equipment": equipment + " units · " + hvac,
    "res-solar":
      solarCapacity > 0 ? format(solarCapacity) + " kWp" : "Grid Only",
    "res-storage":
      storage +
      " MT Cold Room · " +
      (tes === "Integrated" ? "Integrated TES" : "Standard"),
  };
  for (const [id, value] of Object.entries(results)) {
    const output = document.getElementById(id);
    if (output) output.textContent = value;
  }
}

function readLabConfiguration(): LabConfiguration {
  const read = (id: string, fallback: number, min: number, max: number) => {
    const input = document.getElementById(id) as HTMLInputElement | null;
    const value = input?.valueAsNumber;
    return Number.isFinite(value)
      ? Math.min(max, Math.max(min, value as number))
      : fallback;
  };
  const select = (id: string, fallback: string) =>
    (document.getElementById(id) as HTMLSelectElement | null)?.value ||
    fallback;

  return {
    length: read("lab-length", 40, 10, 200),
    width: read("lab-width", 25, 10, 150),
    height: read("lab-height", 8, 3, 30),
    floors: read("lab-floors", 1, 1, 10),
    equipment: read("lab-equipment", 6, 1, 100),
    storage: read("lab-storage", 20, 0, 5000),
    hvac: select("lab-hvac", "Chilled Water + AHU"),
    solar: select("lab-solar", "Yes") === "Yes",
    tes: select("lab-tes", "Integrated") === "Integrated",
  };
}

export default function HomePage() {
  const [loadFactor, setLoadFactor] = useState(0.045);
  const [labConfiguration, setLabConfiguration] = useState<LabConfiguration>({
    length: 40,
    width: 25,
    height: 8,
    floors: 1,
    equipment: 6,
    storage: 20,
    hvac: "Chilled Water + AHU",
    solar: true,
    tes: true,
  });
  const [labView, setLabView] = useState<LabView>("Exterior");
  const commitmentsRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: commitmentsRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    document
      .querySelectorAll<HTMLButtonElement>(".lab-industry-btn")
      .forEach((button, index) => {
        button.setAttribute("aria-pressed", String(index === 0));
      });
    document
      .querySelectorAll<HTMLButtonElement>(".lab-view-btn")
      .forEach((button, index) => {
        button.setAttribute("aria-pressed", String(index === 0));
      });
    updateLabEstimates(0.045);
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const step = Math.min(
      2,
      Math.floor(Math.min(0.999, Math.max(0, progress)) * 3),
    );
    const tab = document.getElementById(
      `tab-garantie-${step + 1}`,
    ) as HTMLButtonElement | null;
    if (tab && tab.getAttribute("aria-selected") !== "true") setTabActive(tab);
  });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main section"),
    );
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const section = entry.target as HTMLElement;
          section.classList.add("section-motion-entering");
          void section.offsetHeight;
          requestAnimationFrame(() => {
            section.classList.remove("section-motion-entering");
            section.classList.add("section-motion-entered");
          });
          currentObserver.unobserve(section);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" },
    );
    sections
      .filter((section) => section.id !== "home")
      .forEach((section, index) => {
        section.dataset.motionDirection = ["up", "left", "right", "scale"][
          index % 4
        ];
        observer.observe(section);
      });
    return () => observer.disconnect();
  }, []);

  function handleClick(event: MouseEvent<HTMLElement>) {
    const target = event.target as HTMLElement;
    const button = target.closest<HTMLButtonElement>("button");
    if (!button) {
      if (target.closest("#mobile-menu a")) {
        document
          .getElementById("mobile-menu-btn")
          ?.setAttribute("aria-expanded", "false");
        document.getElementById("mobile-menu")?.classList.add("hidden");
      }
      return;
    }

    if (button.id === "mobile-menu-btn") {
      const menu = document.getElementById("mobile-menu");
      if (menu) {
        const open = menu.classList.toggle("hidden") === false;
        button.setAttribute("aria-expanded", String(open));
        button.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      }
      return;
    }

    if (button.matches('[role="tab"]')) {
      setTabActive(button);
      return;
    }

    if (button.classList.contains("lab-industry-btn")) {
      const factor = Number(button.dataset.loadFactor) || 0.045;
      setLoadFactor(factor);
      setLabConfiguration(readLabConfiguration());
      document
        .querySelectorAll<HTMLButtonElement>(".lab-industry-btn")
        .forEach((item) => {
          const active = item === button;
          item.classList.toggle("bg-primary", active);
          item.classList.toggle("text-on-primary", active);
          item.classList.toggle("bg-surface", !active);
          item.classList.toggle("text-on-surface", !active);
          item.classList.toggle("border", !active);
          item.classList.toggle("border-outline-variant", !active);
          item.setAttribute("aria-pressed", String(active));
        });
      const badge = document.getElementById("lab-active-industry-badge");
      if (badge)
        badge.textContent =
          button.dataset.industry || "Industrial Manufacturing";
      updateLabEstimates(factor);
      return;
    }

    if (button.classList.contains("lab-view-btn")) {
      document
        .querySelectorAll<HTMLButtonElement>(".lab-view-btn")
        .forEach((item) => {
          const active = item === button;
          item.classList.toggle("bg-lime-accent", active);
          item.classList.toggle("text-on-lime-accent", active);
          item.classList.toggle("bg-primary", !active);
          item.classList.toggle("text-on-primary", !active);
          item.setAttribute("aria-pressed", String(active));
        });
      setLabView((button.dataset.view || "Exterior") as LabView);
      const caption = document.getElementById("lab-view-caption");
      if (caption && button.dataset.caption)
        caption.textContent = button.dataset.caption;
      return;
    }

    if (button.id === "lab-mobile-toggle") {
      const controls = document.getElementById("lab-controls-body");
      if (controls) {
        const hidden = controls.classList.toggle("hidden");
        button.setAttribute("aria-expanded", String(!hidden));
        button.textContent = hidden
          ? "Show configuration controls"
          : "Hide configuration controls";
      }
      return;
    }

    if (button.classList.contains("bilan-choice")) {
      const feedback = document.getElementById("bilan-feedback");
      if (feedback) feedback.textContent = button.dataset.bilanMsg || "";
      return;
    }

    if (button.classList.contains("faq-toggle")) {
      const panelId = button.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      if (panel) {
        const expanded = button.getAttribute("aria-expanded") !== "true";
        button.setAttribute("aria-expanded", String(expanded));
        button
          .closest<HTMLElement>(".faq-item")
          ?.setAttribute("data-open", String(expanded));
        panel.setAttribute("aria-hidden", String(!expanded));
        panel.inert = !expanded;
      }
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    const current = (event.target as HTMLElement).closest<HTMLButtonElement>(
      '[role="tab"]',
    );
    if (!current) return;
    const tablist = current.closest('[role="tablist"]');
    const tabs = Array.from(
      tablist?.querySelectorAll<HTMLButtonElement>('[role="tab"]') || [],
    );
    const index = tabs.indexOf(current);
    let nextIndex = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown")
      nextIndex = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp")
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = tabs.length - 1;
    else return;
    event.preventDefault();
    tabs[nextIndex]?.focus();
    if (tabs[nextIndex]) setTabActive(tabs[nextIndex]);
  }

  function handleChange(event: FormEvent<HTMLElement>) {
    if ((event.target as HTMLElement).closest("#engineering-lab")) {
      updateLabEstimates(loadFactor);
      setLabConfiguration(readLabConfiguration());
    }
  }

  function handleSubmit(event: FormEvent<HTMLElement>) {
    const form = event.target as HTMLFormElement;
    if (form.id === "newsletter-form") {
      event.preventDefault();
      const status = document.getElementById("newsletter-status");
      if (!status) return;
      status.textContent = `Newsletter sign-up is not available yet. Email ${salesEmail} to stay in touch.`;
      status.classList.remove("hidden");
      return;
    }
    if (form.id !== "contact-form") return;
    event.preventDefault();
    const fields: string[] = ["Unexgen | Engineering consultation request"];
    new FormData(form).forEach((value, key) => {
      if (String(value).trim()) fields.push(`${key}: ${value}`);
    });
    window.open(whatsapp(fields.join("\n")), "_blank", "noopener,noreferrer");
    const status = document.getElementById("contact-status");
    if (status) {
      status.textContent =
        "Your enquiry is ready in WhatsApp. Review it there and tap Send to contact our team.";
      status.classList.remove("hidden");
    }
  }

  return (
    <main
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onChange={handleChange}
      onInput={handleChange}
      onSubmit={handleSubmit}
    >
      <StitchMain
        labConfiguration={labConfiguration}
        labView={labView}
        commitmentsRef={commitmentsRef}
      />
    </main>
  );
}
