"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";

type NavLink = { label: string; href: string };
type NavItem = { label: string; href?: string; children?: NavLink[] };

const nav: NavItem[] = [
  { label: "Home", href: "/#home" },
  {
    label: "Solutions",
    children: [
      { label: "Our Solutions", href: "/#solutions" },
      { label: "Manufacturing", href: "/#manufacturing" },
      { label: "Industries", href: "/#industries" },
      { label: "Engineering Lab", href: "/#engineering-lab" },
    ],
  },
  { label: "Projects", href: "/#projects" },
  {
    label: "Company",
    children: [
      { label: "Our Approach", href: "/#approach" },
      { label: "Engineering Commitments", href: "/#commitments" },
      { label: "About Us", href: "/#about" },
      { label: "Our Team", href: "/#team" },
      { label: "Updates", href: "/#updates" },
      { label: "FAQs", href: "/#faq" },
    ],
  },
  { label: "Contact", href: "/#contact" },
];

const dropdownTransition = {
  duration: 0.2,
  ease: [0.2, 0, 0, 1] as const,
};

function navId(label: string) {
  return label.toLowerCase().replaceAll(" ", "-");
}

function Brand() {
  return (
    <Link
      href="/#home"
      className="inline-flex shrink-0 items-center gap-3 rounded-sm text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <svg
        className="size-9"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
      >
        <rect width="36" height="36" rx="8" fill="currentColor" />
        <path
          d="M10 11V21C10 24.3137 12.6863 27 16 27H20C23.3137 27 26 24.3137 26 21V11"
          stroke="var(--lime-accent)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M15 11L21 21M21 11L15 21"
          stroke="var(--surface)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-title text-title-lg font-semibold tracking-tight">
        Unexgen Technology
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const dropdownTriggerRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    function closeOnOutsidePointer(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    }

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () =>
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
  }, []);

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== "Escape") return;
    if (openDropdown) {
      event.preventDefault();
      setOpenDropdown(null);
      dropdownTriggerRef.current?.focus();
      return;
    }
    if (mobileOpen) {
      event.preventDefault();
      setMobileOpen(false);
      mobileToggleRef.current?.focus();
    }
  }

  function handleNavClick() {
    setOpenDropdown(null);
    setMobileOpen(false);
  }

  function toggleDropdown(label: string, event: MouseEvent<HTMLButtonElement>) {
    const willOpen = openDropdown !== label;
    dropdownTriggerRef.current = willOpen ? event.currentTarget : null;
    setOpenDropdown(willOpen ? label : null);
  }

  const dropdownMotion = prefersReducedMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.12 },
      }
    : {
        initial: { opacity: 0, y: -5 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -3 },
        transition: dropdownTransition,
      };

  return (
    <header
      ref={headerRef}
      onKeyDown={handleKeyDown}
      className="site-header sticky top-0 z-40 bg-surface/95 backdrop-blur-sm"
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-gutter-md px-5 md:px-8">
        <Brand />

        <nav
          className="hidden items-center gap-1 xl:flex"
          aria-label="Main navigation"
        >
          {nav.map((item) => {
            if (!item.children) {
              return (
                <Link
                  key={item.label}
                  href={item.href!}
                  onClick={handleNavClick}
                  className="site-nav-link font-label text-label-md text-on-surface"
                >
                  {item.label}
                </Link>
              );
            }

            const id = navId(item.label);
            const expanded = openDropdown === item.label;
            return (
              <div key={item.label} className="site-nav-dropdown">
                <button
                  type="button"
                  id={`desktop-nav-trigger-${id}`}
                  aria-expanded={expanded}
                  aria-controls={`desktop-nav-panel-${id}`}
                  onClick={(event) => toggleDropdown(item.label, event)}
                  className="site-nav-link site-nav-trigger font-label text-label-md text-on-surface"
                >
                  {item.label}
                  <ChevronDown
                    className="site-nav-chevron"
                    size={16}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      id={`desktop-nav-panel-${id}`}
                      key={item.label}
                      {...dropdownMotion}
                      className="site-nav-panel"
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={handleNavClick}
                          className="site-nav-panel-link font-body text-body-sm text-on-surface"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-gutter-sm">
          <Link
            href="/#contact"
            onClick={handleNavClick}
            className="hidden items-center justify-center rounded-full bg-primary px-5 py-3 font-label text-label-md text-on-primary transition-colors duration-state-change hover:bg-deep-pine sm:inline-flex"
          >
            Request a Consultation
          </Link>
          <button
            ref={mobileToggleRef}
            id="mobile-menu-btn"
            type="button"
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => {
              setMobileOpen((value) => !value);
              setOpenDropdown(null);
            }}
            className="inline-flex size-11 items-center justify-center rounded-full border border-outline-variant bg-surface text-primary xl:hidden"
          >
            {mobileOpen ? (
              <X aria-hidden="true" />
            ) : (
              <Menu aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
        className={`mobile-nav-shell xl:hidden${mobileOpen ? " is-open" : ""}`}
      >
        <div className="mobile-nav-inner border-t border-outline-variant bg-surface px-5 py-4">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-7xl flex-col gap-2"
          >
            {nav.map((item) => {
              if (!item.children) {
                return (
                  <Link
                    key={item.label}
                    href={item.href!}
                    onClick={handleNavClick}
                    className="mobile-nav-link font-label text-label-lg text-on-surface"
                  >
                    {item.label}
                  </Link>
                );
              }

              const id = navId(item.label);
              const expanded = openDropdown === item.label;
              return (
                <div key={item.label} className="mobile-nav-group">
                  <button
                    type="button"
                    id={`mobile-nav-trigger-${id}`}
                    aria-expanded={expanded}
                    aria-controls={`mobile-nav-panel-${id}`}
                    onClick={(event) => toggleDropdown(item.label, event)}
                    className="mobile-nav-link mobile-nav-trigger w-full justify-between font-label text-label-lg text-on-surface"
                  >
                    {item.label}
                    <ChevronDown
                      className="site-nav-chevron"
                      size={18}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    id={`mobile-nav-panel-${id}`}
                    aria-hidden={!expanded}
                    inert={!expanded}
                    className={`mobile-nav-submenu${expanded ? " is-open" : ""}`}
                  >
                    <div className="mobile-nav-submenu-inner flex flex-col gap-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={handleNavClick}
                          className="mobile-nav-sublink font-body text-body-md text-on-surface-variant"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
            <Link
              href="/#contact"
              onClick={handleNavClick}
              className="mt-2 inline-flex min-h-11 w-fit items-center justify-center gap-2 rounded-full bg-primary px-6 py-2.5 font-label text-label-lg text-on-primary sm:hidden"
            >
              Request a Consultation{" "}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
