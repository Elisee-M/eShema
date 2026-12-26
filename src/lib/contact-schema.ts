import { z } from "zod";
import { services } from "@/content/services";

export const serviceOptions = [
  ...services.map((service) => ({
    value: service.slug,
    label: service.title,
  })),
  { value: "not-sure", label: "Not sure yet / General inquiry" },
] as const;

export const serviceValues = serviceOptions.map((option) => option.value);

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(100),
  email: z.email("Enter a valid email address."),
  organization: z.string().trim().max(120).optional().or(z.literal("")),
  service: z.enum(serviceValues as [string, ...string[]], {
    error: "Select a service of interest.",
  }),
  details: z
    .string()
    .trim()
    .min(20, "Tell us a little more about your idea or project (at least 20 characters).")
    .max(3000, "Please keep your message under 3,000 characters."),
  // Honeypot: hidden from real users, used to deter automated submissions.
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
