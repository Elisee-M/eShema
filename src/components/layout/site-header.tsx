import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { NavLink } from "@/components/layout/nav-link";
import { MobileNav } from "@/components/layout/mobile-nav";
import { navigation } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 h-[72px] border-b border-line bg-warm-white">
      <div className="site-container flex h-full items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <NavLink key={item.href} href={item.href} label={item.label} />
          ))}
        </nav>

        <div className="hidden md:block">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-electric px-5 py-2.5 text-[0.8125rem] font-semibold text-paper transition-colors hover:bg-[#1c4ab5]"
          >
            Start a conversation
          </Link>
        </div>

        <MobileNav />
      </div>
    </header>
  );
}
