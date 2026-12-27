import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact-schema";

export const runtime = "nodejs";

const attempts = new Map<string, number>();
const WINDOW_MS = 60_000;
const MAX_ATTEMPTS = 3;

function isRateLimited(key: string): boolean {
  const recent = (attempts.get(key) ?? 0) + 1;
  attempts.set(key, recent);
  if (attempts.size > 500) {
    for (const [entry, count] of attempts) {
      if (count <= 1) attempts.delete(entry);
    }
  }
  setTimeout(() => {
    const current = attempts.get(key);
    if (current !== undefined) {
      if (current <= 1) attempts.delete(key);
      else attempts.set(key, current - 1);
    }
  }, WINDOW_MS).unref();
  return recent > MAX_ATTEMPTS;
}

export async function POST(request: Request) {
  const clientKey =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";

  if (isRateLimited(clientKey)) {
    return NextResponse.json(
      { ok: false, error: "Too many submissions. Please try again shortly." },
      { status: 429 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 },
    );
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the highlighted fields and try again.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const data = parsed.data;
  if (data.website) {
    // Honeypot filled: silently pretend the submission succeeded so bots
    // cannot detect the trap and retry with new payloads.
    return NextResponse.json({ ok: true });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !to) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Inquiry delivery is not configured yet. No message was sent. Please try again once eShema's contact email is enabled.",
      },
      { status: 503 },
    );
  }

  const from = process.env.CONTACT_FROM_EMAIL ?? "eShema <onboarding@resend.dev>";
  const resend = new Resend(apiKey);

  try {
    const result = await resend.emails.send({
      from,
      to,
      replyTo: data.email,
      subject: `New inquiry from ${data.name}`,
      text: [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Organization: ${data.organization || "—"}`,
        `Service of interest: ${data.service}`,
        "",
        "Project details:",
        data.details,
      ].join("\n"),
    });

    if (result.error) {
      return NextResponse.json(
        { ok: false, error: "The message could not be delivered. Please try again." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "The message could not be delivered. Please try again." },
      { status: 502 },
    );
  }
}
