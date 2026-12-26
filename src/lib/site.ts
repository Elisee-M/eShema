export const site = {
  name: "eShema",
  tagline: "Engineering ideas. Creating possibilities.",
  promise: "We turn ideas into technology that works.",
  description:
    "eShema is a technology and digital innovation company. We design, engineer and deliver digital solutions that help businesses, institutions and individuals solve real-world challenges.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // Editable placeholders — replace with verified company contact details.
  contact: {
    email: null as string | null,
    location: "Rwanda",
    social: [] as Array<{ label: string; href: string }>,
  },
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
] as const;
