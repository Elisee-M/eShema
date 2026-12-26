import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { Introduction } from "@/components/home/introduction";
import { Capabilities } from "@/components/home/capabilities";
import { SelectedWork } from "@/components/home/selected-work";
import { Approach } from "@/components/home/approach";
import { BrandStatement } from "@/components/home/brand-statement";
import { ContactCta } from "@/components/home/contact-cta";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  description: site.description,
  slogan: site.tagline,
  url: site.url,
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <Hero />
      <Introduction />
      <Capabilities />
      <SelectedWork />
      <Approach />
      <BrandStatement />
      <ContactCta />
    </>
  );
}
