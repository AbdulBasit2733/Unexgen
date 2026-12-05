"use client";
import Image from "next/image";
import { BentoGridItem } from "./ui/bento-grid";
import { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { type Product, quotePath, services } from "@/lib/catalogue";
import { cn } from "@/lib/utils";

export function ProductGallery({
  product: p,
  className,
}: {
  product: Product;
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const photo = p.images[index];
  const count = p.images.length;
  const serviceName =
    services.find((s) => s.slug === p.service)?.name ?? "Engineering system";

  return (
    <BentoGridItem
      className={cn("product", className)}
      header={
        <div className="product-photo">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={photo.file}
              initial={reduced ? false : { opacity: 0.35 }}
              animate={{ opacity: 1 }}
              exit={reduced ? undefined : { opacity: 0.35 }}
              transition={{ duration: reduced ? 0 : 0.2, ease: "easeOut" }}
              className="relative h-full w-full"
            >
              <Image
                src={"/images/" + photo.file}
                alt={photo.alt}
                fill
                loading="lazy"
                sizes="(min-width:1024px) 50vw, (min-width:768px) 50vw, 100vw"
              />
            </motion.div>
          </AnimatePresence>
          {count > 1 && (
            <div className="gallery-controls">
              <button
                type="button"
                aria-label={"Previous image of " + p.title}
                onClick={() => setIndex((index + count - 1) % count)}
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <span aria-live="polite" className="px-1 tabular-nums">
                {index + 1} / {count}
              </span>
              <button
                type="button"
                aria-label={"Next image of " + p.title}
                onClick={() => setIndex((index + 1) % count)}
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      }
      icon={<span className="pill-tag w-fit">{serviceName}</span>}
      title={<h3 className="mt-1">{p.title}</h3>}
      description={
        <>
          <p>{p.description}</p>
          <a className="textlink" href={quotePath(p.service, p.title)}>
            Enquire about product <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </>
      }
    />
  );
}
