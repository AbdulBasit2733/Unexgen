"use client";
import type {
  AnchorHTMLAttributes,
  HTMLAttributes,
  PointerEvent,
  ReactNode,
} from "react";
import { cn } from "@/lib/utils";

type Variant = "light" | "subtle" | "dark";

type BaseProps = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

type LinkCardProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    as?: "a";
  };

type BoxCardProps = BaseProps &
  HTMLAttributes<HTMLElement> & {
    href?: undefined;
    as?: "article" | "div" | "section";
  };

export type SpotlightCardProps = LinkCardProps | BoxCardProps;

const variantClass: Record<Variant, string> = {
  light: "bento-card",
  subtle: "bento-card-subtle",
  dark: "bento-card-dark",
};

export function SpotlightCard(props: SpotlightCardProps) {
  const { variant = "light", className, children } = props;

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  const overlay = (
    <span
      aria-hidden="true"
      style={{
        background:
          variant === "dark"
            ? "var(--spotlight-dark)"
            : "var(--spotlight-light)",
      }}
      className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100 motion-reduce:hidden"
    />
  );

  const sharedClass = cn(
    "group/spot no-underline",
    variantClass[variant],
    className,
  );

  if (typeof props.href === "string") {
    const {
      variant: _v,
      className: _c,
      children: _ch,
      as: _as,
      onPointerMove,
      ...anchorProps
    } = props;
    return (
      <a
        {...anchorProps}
        onPointerMove={(e) => {
          handlePointerMove(e);
          onPointerMove?.(e);
        }}
        className={sharedClass}
      >
        {overlay}
        <div className="relative z-10 flex h-full flex-col justify-between gap-5">
          {children}
        </div>
      </a>
    );
  }

  const {
    variant: _v,
    className: _c,
    children: _ch,
    as: Tag = "article",
    href: _href,
    onPointerMove,
    ...boxProps
  } = props;
  return (
    <Tag
      {...boxProps}
      onPointerMove={(e) => {
        handlePointerMove(e);
        onPointerMove?.(e);
      }}
      className={sharedClass}
    >
      {overlay}
      <div className="relative z-10 flex h-full flex-col justify-between gap-5">
        {children}
      </div>
    </Tag>
  );
}
