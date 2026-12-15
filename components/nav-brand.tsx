import Image from "next/image";
import Link from "next/link";

export function Brand() {
  return (
    <Link
      href="/#home"
      className="inline-flex min-w-0 shrink items-center gap-2.5 rounded-sm text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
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
      <span className="truncate font-title text-base font-semibold tracking-tight sm:text-title-lg">
        Unexgen Technology
      </span>
    </Link>
  );
}
