"use client";
import Image from "next/image";
import Link from "next/link";
import logo from "@/public/logo-white-bg.png";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
export function Brand() {
  return (
    <Link className="brand" href="/">
      <Image
        className="brand-mark"
        src={logo}
        alt=""
        width={48}
        height={48}
        unoptimized
        loading="eager"
      />
      Unexgen
    </Link>
  );
}
export function Header() {
  const path = usePathname(),
    [solid, set] = useState(false),
    [active, mark] = useState(""),
    [open, toggle] = useState(false);
  useEffect(() => {
    const sections = [...document.querySelectorAll("main section[id]")];
    function update() {
      set(scrollY > 48);
      mark(
        sections.filter((s) => s.getBoundingClientRect().top <= 130).at(-1)
          ?.id || "",
      );
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [path]);
  const solution = path.startsWith("/solutions/");
  const about = path === "/about";
  const contact = solution || path === "/contact" ? "#contact" : "/#contact";
  const links = [
    "Solutions",
    "Projects",
    "About",
    "Contact",
    "Team",
    "Clients",
  ].map((l) => (
    <a
      key={l}
      aria-current={
        about && l === "About"
          ? "page"
          : (solution && active !== "contact" ? "solutions" : active) ===
              l.toLowerCase()
            ? "location"
            : undefined
      }
      href={
        l === "About"
          ? "/about"
          : l === "Contact"
            ? contact
            : "/#" + l.toLowerCase()
      }
      onClick={() => toggle(false)}
    >
      {l}
    </a>
  ));
  return (
    <header
      className={solid || (path !== "/" && !solution && !about) ? "solid" : ""}
    >
      <div className="wrap">
        <Brand />
        <nav>{links.slice(0, 4)}</nav>
        <Link className="pill" href={contact}>
          Get a quote <ArrowUpRight />
        </Link>
        <Dialog.Root open={open} onOpenChange={toggle}>
          <Dialog.Trigger className="menu" aria-label="Open navigation">
            <Menu />
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Content className="mobile" aria-describedby={undefined}>
              <Dialog.Title className="sr-only">Navigation</Dialog.Title>
              <Dialog.Close aria-label="Close menu">
                <X />
              </Dialog.Close>
              {links}
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
