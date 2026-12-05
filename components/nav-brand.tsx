import Image from "next/image";
import Link from "next/link";

export function Brand() {
  return (
    <Link
      href="/#home"
      className="inline-flex shrink-0 items-center gap-3 rounded-sm text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <Image
        src="/logo-white-bg.png"
        alt=""
        width={36}
        height={36}
        aria-hidden="true"
        priority
        className="size-9 shrink-0 object-contain brightness-0"
      />
      <span className="font-title text-title-lg font-semibold tracking-tight">
        Unexgen Technology
      </span>
    </Link>
  );
}
