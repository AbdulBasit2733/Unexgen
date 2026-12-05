"use client";
import { useEffect, useRef, useState, type ComponentProps } from "react";
export function SectionReveal({
  children,
  className = "",
  ...props
}: ComponentProps<"section">) {
  const host = useRef<HTMLElement>(null),
    [visible, setVisible] = useState(true);
  useEffect(() => {
    if (!host.current || matchMedia("(prefers-reduced-motion:reduce)").matches)
      return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) observer.disconnect();
      },
      { threshold: 0.04, rootMargin: "0px 0px -24px 0px" },
    );
    observer.observe(host.current);
    return () => observer.disconnect();
  }, []);
  return (
    <section
      {...props}
      ref={host}
      className={`${className} transition-[opacity,transform] duration-250 ease-out motion-reduce:transform-none motion-reduce:transition-none motion-reduce:opacity-100 ${visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
    >
      {children}
    </section>
  );
}
