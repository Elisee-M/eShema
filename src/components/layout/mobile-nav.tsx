"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { navigation } from "@/lib/site";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex h-11 w-11 items-center justify-center border border-line text-obsidian transition-colors hover:border-obsidian"
      >
        {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={reducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-x-0 top-[72px] bottom-0 z-40 overflow-y-auto bg-obsidian text-warm-white"
          >
            <nav aria-label="Mobile navigation" className="site-container py-10">
              <p className="eyebrow mb-8 text-slate">Navigation</p>
              <ul className="divide-y divide-line-dark border-y border-line-dark">
                {navigation.map((item, index) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname === item.href || pathname.startsWith(`${item.href}/`);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-baseline gap-5 py-4 font-display text-2xl font-medium tracking-[-0.03em] transition-colors ${
                          active ? "text-electric" : "text-warm-white hover:text-electric"
                        }`}
                      >
                        <span className="eyebrow text-slate">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="mt-10 inline-flex w-full items-center justify-center bg-electric px-6 py-4 text-sm font-semibold text-paper transition-colors hover:bg-[#1c4ab5]"
              >
                Start a conversation
              </Link>
              <p className="eyebrow mt-8 text-slate">Engineering ideas. Creating possibilities.</p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
