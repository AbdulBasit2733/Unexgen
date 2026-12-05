"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Building2,
  Home,
  Layers,
  MoreHorizontal,
  Phone,
  X,
} from "lucide-react";
import { services, servicePath } from "@/lib/catalogue";

type TabItem = {
  id: string;
  label: string;
  href: string;
  description?: string;
};

const MAX_VISIBLE_TABS = 5;

const mobileNavItems: TabItem[] = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "solutions", label: "Solutions", href: "/#solutions" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "contact", label: "Contact", href: "/#contact" },
  {
    id: "manufacturing",
    label: "Manufacturing",
    href: "/#manufacturing",
    description: "Custom fabrication & plant equipment",
  },
  {
    id: "industries",
    label: "Industries",
    href: "/#industries",
    description: "7 industrial & commercial sectors",
  },
  {
    id: "engineering-lab",
    label: "Engineering Lab",
    href: "/#engineering-lab",
    description: "3D solar roof-fit configurator",
  },
  {
    id: "approach",
    label: "Our Approach",
    href: "/#approach",
    description: "Consultancy to commissioning workflow",
  },
  {
    id: "commitments",
    label: "Commitments",
    href: "/#commitments",
    description: "Engineering clarity and execution",
  },
  {
    id: "about",
    label: "About Us",
    href: "/#about",
    description: "Company profile & vision",
  },
  {
    id: "team",
    label: "Our Team",
    href: "/#team",
    description: "Engineering leadership",
  },
  {
    id: "updates",
    label: "Updates",
    href: "/#updates",
    description: "HVAC, cold storage & solar insights",
  },
  {
    id: "faq",
    label: "FAQs",
    href: "/#faq",
    description: "Capabilities, solar consultation & site location",
  },
];

const hasOverflow = mobileNavItems.length > MAX_VISIBLE_TABS;
const primaryTabs = hasOverflow
  ? mobileNavItems.slice(0, MAX_VISIBLE_TABS - 1)
  : mobileNavItems;
const overflowItems = hasOverflow
  ? mobileNavItems.slice(MAX_VISIBLE_TABS - 1)
  : [];
const primaryIds = new Set(primaryTabs.map((item) => item.id));

function TabIcon({ id }: { id: string }) {
  if (id === "home") return <Home size={18} aria-hidden="true" />;
  if (id === "solutions") return <Layers size={18} aria-hidden="true" />;
  if (id === "projects") return <Building2 size={18} aria-hidden="true" />;
  if (id === "contact") return <Phone size={18} aria-hidden="true" />;
  return <MoreHorizontal size={18} aria-hidden="true" />;
}

export function MobileTabNav() {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const moreButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (pathname !== "/") return;
    const ids = mobileNavItems.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!moreOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMoreOpen(false);
        moreButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [moreOpen]);

  const isServiceRoute = pathname.startsWith("/services/");
  const activeTabId = isServiceRoute
    ? "more"
    : primaryIds.has(activeSection)
      ? activeSection
      : "more";

  return (
    <div className="sticky bottom-0 z-50 mt-auto xl:hidden">
      {/* Backdrop for the upward "More" sheet */}
      <div
        aria-hidden="true"
        onClick={() => setMoreOpen(false)}
        className={`fixed inset-0 z-40 bg-dark-slate/45 transition-opacity duration-150 motion-reduce:transition-none ${
          moreOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      {/* Upward "More" overflow sheet (visible when items > 5) */}
      {hasOverflow && (
        <div
          id="mobile-more-sheet"
          role="dialog"
          aria-modal="false"
          aria-label="More navigation destinations"
          aria-hidden={!moreOpen}
          inert={!moreOpen}
          className={`fixed inset-x-0 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-50 mx-auto max-w-lg px-3 transition-[opacity,transform,visibility] duration-250 ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:transition-none ${
            moreOpen
              ? "visible translate-y-0 opacity-100 pointer-events-auto"
              : "invisible translate-y-3 opacity-0 pointer-events-none"
          }`}
        >
          <div className="max-h-[min(70svh,520px)] overflow-y-auto rounded-lg border border-outline-variant bg-surface p-4 shadow-[var(--shadow-md)]">
            <div className="mb-3 flex items-center justify-between border-b border-outline-variant pb-2.5">
              <span className="font-title text-base font-medium text-primary">
                Explore Unexgen
              </span>
              <button
                type="button"
                aria-label="Close more navigation"
                onClick={() => {
                  setMoreOpen(false);
                  moreButtonRef.current?.focus();
                }}
                className="inline-flex size-9 items-center justify-center rounded-full border border-outline-variant text-primary transition-colors duration-150 hover:bg-sage-surface motion-reduce:transition-none"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <div className="mb-4">
              <p className="mb-2 font-label text-label-md text-on-surface-variant">
                Engineering services
              </p>
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {services.map((service) => {
                  const href = servicePath(service);
                  const current = pathname === href;
                  return (
                    <Link
                      key={service.slug}
                      href={href}
                      onClick={() => setMoreOpen(false)}
                      className={`flex min-h-11 items-center justify-between gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors duration-150 motion-reduce:transition-none ${
                        current
                          ? "border-primary bg-sage-surface text-primary"
                          : "border-outline-variant bg-neutral-card text-dark-slate hover:bg-sage-surface hover:text-primary"
                      }`}
                    >
                      <span className="truncate">{service.name}</span>
                      <ArrowUpRight
                        size={15}
                        aria-hidden="true"
                        className="shrink-0"
                      />
                    </Link>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-2 font-label text-label-md text-on-surface-variant">
                Sections &amp; resources
              </p>
              <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                {overflowItems.map((item) => {
                  const isCurrentSection =
                    pathname === "/" && activeSection === item.id;
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={() => {
                        setActiveSection(item.id);
                        setMoreOpen(false);
                      }}
                      className={`flex min-h-11 flex-col justify-center rounded-lg px-3 py-2 transition-colors duration-150 motion-reduce:transition-none ${
                        isCurrentSection
                          ? "bg-sage-surface text-primary"
                          : "text-on-surface hover:bg-sage-surface hover:text-primary"
                      }`}
                    >
                      <span className="font-label text-sm font-medium text-primary">
                        {item.label}
                      </span>
                      {item.description && (
                        <span className="text-xs text-on-surface-variant">
                          {item.description}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 border-t border-outline-variant pt-3">
              <Link
                href="/#contact"
                onClick={() => setMoreOpen(false)}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 font-label text-sm font-medium text-on-primary transition-colors duration-150 hover:bg-deep-pine motion-reduce:transition-none"
              >
                Request a Consultation
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Sticky Mobile Bottom Tab Bar (<= 5 slots; slot 5 is "More" when > 5 items) */}
      <nav
        aria-label="Mobile tab navigation"
        className="relative z-50 w-full border-t border-outline-variant bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md"
      >
        <div className="mx-auto grid max-w-lg grid-cols-5 items-stretch gap-1 px-1.5 py-1.5">
          {primaryTabs.map((tab) => {
            const active = !moreOpen && activeTabId === tab.id;
            return (
              <Link
                key={tab.id}
                href={tab.href}
                aria-current={active ? "page" : undefined}
                onClick={() => {
                  setActiveSection(tab.id);
                  setMoreOpen(false);
                }}
                className={`flex min-h-12 min-w-0 flex-col items-center justify-center gap-0.5 rounded-lg px-1 py-1.5 font-label text-[11px] leading-tight transition-colors duration-150 motion-reduce:transition-none ${
                  active
                    ? "bg-sage-surface font-semibold text-primary"
                    : "text-on-surface-variant hover:bg-neutral-card hover:text-primary"
                }`}
              >
                <TabIcon id={tab.id} />
                <span className="max-w-full truncate">{tab.label}</span>
              </Link>
            );
          })}

          {hasOverflow && (
            <button
              ref={moreButtonRef}
              id="mobile-tab-more-btn"
              type="button"
              aria-expanded={moreOpen}
              aria-controls="mobile-more-sheet"
              onClick={() => setMoreOpen((open) => !open)}
              className={`flex min-h-12 min-w-0 flex-col items-center justify-center gap-0.5 rounded-lg px-1 py-1.5 font-label text-[11px] leading-tight transition-colors duration-150 motion-reduce:transition-none ${
                moreOpen || activeTabId === "more"
                  ? "bg-lime-accent font-semibold text-on-lime-accent"
                  : "text-on-surface-variant hover:bg-neutral-card hover:text-primary"
              }`}
            >
              {moreOpen ? (
                <X size={18} aria-hidden="true" />
              ) : (
                <MoreHorizontal size={18} aria-hidden="true" />
              )}
              <span className="max-w-full truncate">More</span>
            </button>
          )}
        </div>
      </nav>
    </div>
  );
}
