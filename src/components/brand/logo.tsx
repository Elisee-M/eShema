import Link from "next/link";
import { LogoMark } from "@/components/brand/logo-mark";
import { site } from "@/lib/site";

type LogoProps = {
  variant?: "light" | "dark";
  href?: string;
};

export function Logo({ variant = "dark", href = "/" }: LogoProps) {
  const tone = variant === "dark" ? "text-obsidian" : "text-warm-white";

  return (
    <Link
      href={href}
      aria-label={`${site.name} — home`}
      className={`group inline-flex items-center gap-2.5 ${tone} focus-visible:outline-offset-4`}
    >
      <LogoMark className="h-7 w-7 shrink-0 transition-transform duration-300 group-hover:rotate-[-8deg]" />
      <span className="font-display text-[1.375rem] font-semibold leading-none tracking-[-0.055em]">
        eShema
      </span>
    </Link>
  );
}
