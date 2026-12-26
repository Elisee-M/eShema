import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { services } from "@/content/services";
import { navigation, site } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-obsidian text-warm-white">
      <div className="site-container py-16 md:py-20">
        <div className="grid gap-12 border-b border-line-dark pb-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <Logo variant="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate">
              {site.description}
            </p>
            <p className="eyebrow mt-7 text-slate">{site.tagline}</p>
          </div>

          <div className="md:col-span-2">
            <h2 className="eyebrow text-slate">Navigate</h2>
            <ul className="mt-5 space-y-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-warm-white/90 transition-colors hover:text-electric"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="eyebrow text-slate">Capabilities</h2>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-sm text-warm-white/90 transition-colors hover:text-electric"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="eyebrow text-slate">Contact</h2>
            <ul className="mt-5 space-y-3 text-sm text-warm-white/90">
              <li>
                {site.contact.email ? (
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="transition-colors hover:text-electric"
                  >
                    {site.contact.email}
                  </a>
                ) : (
                  <span className="text-slate">Email — to be added</span>
                )}
              </li>
              <li className="text-slate">{site.contact.location}</li>
              {site.contact.social.length === 0 && (
                <li className="text-slate">Social profiles — to be added</li>
              )}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-8 text-xs text-slate sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} eShema. All rights reserved.</p>
          <p className="eyebrow">{site.promise}</p>
        </div>
      </div>
    </footer>
  );
}
