"use client";

import Image from "next/image";
import { whatsapp } from "@/lib/contact";

export function WhatsappFloat() {
  return (
    <a
      href={whatsapp()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="flex size-12 items-center justify-center rounded-full border border-outline-variant bg-surface p-2.5 shadow-[var(--shadow-md)] transition-colors duration-150 hover:border-primary hover:bg-sage-surface motion-reduce:transition-none"
    >
      <Image
        src="/images/whatsapp-bg-removed.png"
        alt=""
        aria-hidden="true"
        width={26}
        height={26}
        className="size-[26px] object-contain"
      />
    </a>
  );
}
