import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type ActionLinkProps = {
  href: string;
  children: string;
  variant?: "primary" | "secondary" | "text" | "light";
  className?: string;
};

const styles = {
  primary:
    "bg-electric text-paper hover:bg-[#1c4ab5] border border-electric px-6 py-3.5",
  secondary:
    "border border-obsidian text-obsidian hover:bg-obsidian hover:text-warm-white px-6 py-3.5",
  light:
    "bg-warm-white text-obsidian hover:bg-electric hover:text-paper border border-warm-white px-6 py-3.5",
  text: "text-electric hover:text-obsidian px-0 py-1",
} as const;

export function ActionLink({
  href,
  children,
  variant = "primary",
  className = "",
}: ActionLinkProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-2.5 text-sm font-semibold transition-colors duration-200 ${styles[variant]} ${className}`}
    >
      <span>{children}</span>
      <ArrowUpRight
        size={16}
        aria-hidden="true"
        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </Link>
  );
}
