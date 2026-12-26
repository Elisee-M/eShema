"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight } from "lucide-react";
import {
  contactSchema,
  serviceOptions,
  type ContactFormValues,
} from "@/lib/contact-schema";

const inputClass =
  "mt-2.5 w-full border border-line bg-paper px-4 py-3.5 text-sm text-obsidian placeholder:text-slate/70 transition-colors focus:border-electric focus:outline-none";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState<string>("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      organization: "",
      service: "",
      details: "",
      website: "",
    },
  });

  async function onSubmit(values: ContactFormValues) {
    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result: { ok?: boolean; error?: string } | null = await response
        .json()
        .catch(() => null);

      if (!response.ok || !result?.ok) {
        setStatus("error");
        setFeedback(
          result?.error ?? "Something went wrong. Please try again in a moment.",
        );
        return;
      }

      setStatus("success");
      setFeedback("Your inquiry has been received. We will be in touch soon.");
      reset();
    } catch {
      setStatus("error");
      setFeedback("We could not reach the server. Please check your connection and try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-7">
      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="eyebrow text-ink-muted">
            Full name <span className="text-electric">*</span>
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={inputClass}
            {...register("name")}
          />
          {errors.name && (
            <p id="name-error" className="mt-2 text-xs text-electric">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="eyebrow text-ink-muted">
            Email address <span className="text-electric">*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={inputClass}
            {...register("email")}
          />
          {errors.email && (
            <p id="email-error" className="mt-2 text-xs text-electric">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="organization" className="eyebrow text-ink-muted">
            Organization <span className="text-slate">(optional)</span>
          </label>
          <input
            id="organization"
            type="text"
            autoComplete="organization"
            placeholder="Company or institution"
            className={inputClass}
            {...register("organization")}
          />
        </div>

        <div>
          <label htmlFor="service" className="eyebrow text-ink-muted">
            Service of interest <span className="text-electric">*</span>
          </label>
          <select
            id="service"
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "service-error" : undefined}
            className={inputClass}
            {...register("service")}
          >
            <option value="">Select a capability</option>
            {serviceOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.service && (
            <p id="service-error" className="mt-2 text-xs text-electric">
              {errors.service.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="details" className="eyebrow text-ink-muted">
          Project details <span className="text-electric">*</span>
        </label>
        <textarea
          id="details"
          rows={6}
          placeholder="Tell us about the problem, your goals and any relevant context."
          aria-invalid={Boolean(errors.details)}
          aria-describedby={errors.details ? "details-error" : undefined}
          className={`${inputClass} resize-y`}
          {...register("details")}
        />
        {errors.details && (
          <p id="details-error" className="mt-2 text-xs text-electric">
            {errors.details.message}
          </p>
        )}
      </div>

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="group inline-flex items-center justify-center gap-2.5 bg-electric px-6 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-[#1c4ab5] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span>{status === "submitting" ? "Sending inquiry…" : "Send inquiry"}</span>
          <ArrowUpRight
            size={16}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </button>
        <p className="text-xs text-ink-muted">Fields marked * are required.</p>
      </div>

      {status === "success" && (
        <p
          role="status"
          aria-live="polite"
          className="border border-electric/30 bg-electric/5 px-4 py-3 text-sm text-obsidian"
        >
          {feedback}
        </p>
      )}
      {status === "error" && (
        <p
          role="alert"
          aria-live="assertive"
          className="border border-electric/40 bg-paper px-4 py-3 text-sm text-obsidian"
        >
          {feedback}
        </p>
      )}
    </form>
  );
}
