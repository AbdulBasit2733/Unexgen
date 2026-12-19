"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function PageMotion() {
  const path = usePathname();
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    if (!motion.matches || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (entry.boundingClientRect.top > 0 && motion.matches) {
          entry.target.classList.add("reveal-in");
        }
      }
    });
    const items = document.querySelectorAll("main [data-reveal]");
    items.forEach((item) => observer.observe(item));
    return () => {
      observer.disconnect();
      items.forEach((item) => item.classList.remove("reveal-in"));
    };
  }, [path]);
  return null;
}
