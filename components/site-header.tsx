"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { Brand } from "./nav-brand";
type NavLink = { label: string; href: string; description: string };
type NavItem = { label: string; href?: string; children?: NavLink[] };
export const nav: NavItem[] = [
  { label: "Home", href: "/#home" },
  {
    label: "Solutions",
    children: [
      {
        label: "Our solutions",
        href: "/#solutions",
        description:
          "Explore our industrial systems and the engineering services behind them.",
      },
      {
        label: "Manufacturing",
        href: "/#manufacturing",
        description:
          "See our fabrication capabilities for industrial equipment and installations.",
      },
      {
        label: "Industries",
        href: "/#industries",
        description:
          "Explore engineering applications across the industries we serve.",
      },
    ],
  },
  { label: "Projects", href: "/#projects" },
  {
    label: "Company",
    children: [
      {
        label: "Our approach",
        href: "/#approach",
        description:
          "Follow the steps from your initial enquiry to engineering support.",
      },
      {
        label: "Engineering commitments",
        href: "/#commitments",
        description:
          "Discover our approach to technical clarity, execution and support.",
      },
      {
        label: "About us",
        href: "/#about",
        description:
          "Meet Unexgen and learn about our engineering and manufacturing focus.",
      },
      {
        label: "Our team",
        href: "/#team",
        description:
          "Meet the people working across our engineering and operations teams.",
      },
      {
        label: "FAQs",
        href: "/#faq",
        description:
          "Find answers about our capabilities, estimates and project enquiries.",
      },
    ],
  },
  { label: "Contact", href: "/#contact" },
];
export function SiteHeader() {
  const [open, setOpen] = useState<string | null>(null);
  const header = useRef<HTMLElement>(null),
    triggers = useRef<Record<string, HTMLButtonElement | null>>({}),
    timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancel = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };
  const close = () => {
    cancel();
    setOpen(null);
  };
  const delayedClose = (label: string) => {
    cancel();
    timer.current = setTimeout(
      () => setOpen((o) => (o === label ? null : o)),
      150,
    );
  };
  useEffect(() => {
    const outside = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) {
        if (timer.current) clearTimeout(timer.current);
        setOpen(null);
      }
    };
    const media = matchMedia("(min-width:1280px)");
    const resize = () => {
      setOpen(null);
    };
    document.addEventListener("pointerdown", outside);
    media.addEventListener("change", resize);
    return () => {
      document.removeEventListener("pointerdown", outside);
      media.removeEventListener("change", resize);
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);
  const link =
    "inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 py-2 font-label text-sm font-medium text-on-surface-variant transition-colors duration-150 hover:bg-surface hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none";
  const panelLink =
    "group flex min-h-11 flex-col gap-1 rounded-md px-4 py-3 text-on-surface transition-colors duration-150 hover:bg-sage-surface focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary motion-reduce:transition-none";
  const chevron = (label: string) => (
    <ChevronDown
      size={16}
      aria-hidden="true"
      className={`transition-transform duration-150 motion-reduce:transition-none ${open === label ? "rotate-180" : ""}`}
    />
  );
  const children = (item: NavItem) => (
    <>
      {item.children?.map((child) => (
        <Link
          key={child.href}
          href={child.href}
          onClick={close}
          className={panelLink}
        >
          <span className="flex items-center justify-between gap-3 font-medium text-primary">{child.label}<ArrowUpRight size={15} aria-hidden="true" className="shrink-0 text-on-surface-variant transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" /></span>
          <span className="text-sm leading-5 text-on-surface-variant">
            {child.description}
          </span>
        </Link>
      ))}
    </>
  );
  return (
    <header
      ref={header}
      className="sticky top-0 z-40 border-b border-outline-variant/80 bg-surface/95 backdrop-blur-md"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          cancel();
          if (open) {
            triggers.current[open]?.focus();
            setOpen(null);
          }
        }
      }}
    >
      <div className="mx-auto flex h-20 w-full max-w-[1440px] items-center justify-between gap-4 px-5 md:px-8">
        <Brand />
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 rounded-full border border-outline-variant bg-neutral-card/70 p-1 xl:flex"
        >
          {nav.map((item) =>
            !item.children ? (
              <Link
                key={item.label}
                href={item.href!}
                className={link}
                onClick={close}
              >
                {item.label}
              </Link>
            ) : (
              <div
                key={item.label}
                className="relative"
                onPointerEnter={(e) => {
                  if (
                    e.pointerType !== "touch" &&
                    matchMedia("(hover:hover) and (pointer:fine)").matches
                  ) {
                    cancel();
                    setOpen(item.label);
                  }
                }}
                onPointerLeave={(e) => {
                  if (!e.currentTarget.contains(document.activeElement))
                    delayedClose(item.label);
                }}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget))
                    delayedClose(item.label);
                }}
              >
                <button
                  ref={(el) => {
                    triggers.current[item.label] = el;
                  }}
                  id={`desktop-nav-trigger-${item.label.toLowerCase()}`}
                  type="button"
                  aria-expanded={open === item.label}
                  aria-controls={`desktop-nav-panel-${item.label.toLowerCase()}`}
                  className={`${link} ${open === item.label ? "bg-surface text-primary" : ""}`}
                  onClick={() => {
                    cancel();
                    setOpen((o) => (o === item.label ? null : item.label));
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      cancel();
                      const group = e.currentTarget.parentElement;
                      setOpen(item.label);
                      requestAnimationFrame(() =>
                        group?.querySelector<HTMLAnchorElement>("a")?.focus(),
                      );
                    }
                  }}
                >
                  {item.label}
                  {chevron(item.label)}
                </button>
                <div
                  id={`desktop-nav-panel-${item.label.toLowerCase()}`}
                  aria-hidden={open !== item.label}
                  inert={open !== item.label}
                  onPointerEnter={cancel}
                  className={`absolute left-0 top-full z-50 w-80 max-w-[calc(100vw-8rem)] pt-2 transition-[opacity,transform] duration-150 motion-reduce:transition-none ${open === item.label ? "translate-y-0 opacity-100 pointer-events-auto" : "-translate-y-1 opacity-0 pointer-events-none"}`}
                >
                  <div className="flex max-h-[calc(100svh-6rem)] flex-col gap-1 overflow-y-auto rounded-lg border border-outline-variant bg-surface p-2 shadow-[var(--shadow-nav)]">
                    {children(item)}
                  </div>
                </div>
              </div>
            ),
          )}
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/#contact"
            onClick={close}
            className="hidden min-h-11 items-center gap-3 rounded-full bg-primary py-2 pl-5 pr-2 text-sm font-medium text-on-primary transition-colors duration-150 hover:bg-deep-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none sm:inline-flex"
          >
            Request a consultation <span className="inline-flex size-8 items-center justify-center rounded-full bg-lime-accent text-on-lime-accent"><ArrowUpRight size={16} aria-hidden="true" /></span>
          </Link>
        </div>
      </div>
    </header>
  );
}
