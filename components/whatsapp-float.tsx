"use client";

import { usePathname } from "next/navigation";
import { whatsapp } from "@/lib/contact";
import Image from "next/image";

export function WhatsappFloat() {
  const pathname = usePathname();
  if (pathname === "/") return null;

  return (
    <a
      href={whatsapp()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed right-5 bottom-5 z-50 flex size-13 items-center justify-center rounded-full border border-border bg-card p-2.5 shadow-[var(--shadow-md)] transition-[transform,box-shadow] duration-200 hover:scale-105 sm:right-6 sm:bottom-6"
    >
      <Image
        src="/images/whatsapp-bg-removed.png"
        alt=""
        aria-hidden="true"
        width={28}
        height={28}
        className="h-7 w-7 object-contain"
      />
    </a>
  );
}
