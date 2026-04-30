"use client";

import * as React from "react";
import { Section } from "@/components/sections/Section";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { supabaseBrowser } from "@/lib/supabase/browser";
import { messageSchema } from "@/lib/validators/message";

const WHATSAPP_NUMBER = "919994561739";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
  company: string;
};

export function MessageMe() {
  const [form, setForm] = React.useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
    company: "",
  });
  const [status, setStatus] = React.useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");
  const [error, setError] = React.useState<string | null>(null);

  function onChange<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setStatus("sending");

    const parsed = messageSchema.safeParse(form);
    if (!parsed.success) {
      setStatus("error");
      setError(parsed.error.issues[0]?.message ?? "Please check your input.");
      return;
    }

    if (parsed.data.company) {
      // Honeypot filled => silently succeed.
      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "", company: "" });
      return;
    }

    const waText = [
      "Hi Akshayaa!",
      "Message from portfolio:",
      `Name: ${parsed.data.name}`,
      `Email: ${parsed.data.email}`,
      parsed.data.subject ? `Subject: ${parsed.data.subject}` : null,
      "",
      parsed.data.message,
    ]
      .filter(Boolean)
      .join("\n");
    const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      waText,
    )}`;

    let insertError: unknown = null;
    try {
      const supabase = supabaseBrowser();
      const result = await supabase.from("messages").insert({
        name: parsed.data.name,
        email: parsed.data.email,
        subject: parsed.data.subject || null,
        message: parsed.data.message,
      });
      insertError = result.error;
    } catch (e) {
      insertError = e;
    }

    if (insertError) {
      // Fallback: open WhatsApp with the full message so you receive it instantly.
      window.open(waHref, "_blank", "noopener,noreferrer");
      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "", company: "" });
      return;
    }

    setStatus("sent");
    setForm({ name: "", email: "", subject: "", message: "", company: "" });
  }

  const disabled = status === "sending";
  const quickText = "Hi Akshayaa! I just sent you a message from your portfolio.";
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(quickText)}`;

  return (
    <Section
      id="message"
      eyebrow="Message me"
      title="Send a message"
      description="Share what you need and I’ll get back to you."
    >
      <form
        onSubmit={onSubmit}
        className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[var(--shadow)]"
      >
        <div className="grid gap-4 md:grid-cols-2">
          <Field
            label="Your name"
            value={form.name}
            onChange={(v) => onChange("name", v)}
            placeholder="Enter your name"
            disabled={disabled}
          />
          <Field
            label="EmailId"
            value={form.email}
            onChange={(v) => onChange("email", v)}
            placeholder="you@email.com"
            disabled={disabled}
            type="email"
          />
          <div className="hidden">
            <Field
              label="Company"
              value={form.company}
              onChange={(v) => onChange("company", v)}
              placeholder="(leave empty)"
              disabled={disabled}
            />
          </div>
          <div className="md:col-span-2">
            <Field
              label="Subject"
              value={form.subject}
              onChange={(v) => onChange("subject", v)}
              placeholder="What is this about?"
              disabled={disabled}
            />
          </div>
          <div className="md:col-span-2">
            <Field
              label="Message"
              value={form.message}
              onChange={(v) => onChange("message", v)}
              placeholder="Write your message..."
              disabled={disabled}
              textarea
            />
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-4">
          <div className="text-sm text-white/55">
            {status === "sent" ? (
              <div className="space-y-2">
                <p>
                  <span className="text-[var(--brand)]">Message sent.</span>
                </p>
                <p className="text-white/60">
                  Hey—text me and I’ll see it instantly:
                </p>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-9 items-center justify-center rounded-full border border-white/15 bg-white/10 px-4 text-sm text-white transition hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                  >
                    WhatsApp “Hey, text me”
                  </a>
                  <a
                    href="tel:+919994561739"
                    className="inline-flex h-9 items-center justify-center rounded-full border border-white/15 bg-black/20 px-4 text-sm text-white/80 transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                  >
                    Call me
                  </a>
                </div>
              </div>
            ) : status === "error" ? (
              <span className="text-red-300">
                {error ?? "Something went wrong."}
              </span>
            ) : (
              "No spam. Your message will be stored securely."
            )}
          </div>
          <Button type="submit" disabled={disabled}>
            {status === "sending" ? "Sending..." : "Send message"}
          </Button>
        </div>
      </form>
    </Section>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  disabled,
  type = "text",
  textarea,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  type?: string;
  textarea?: boolean;
}) {
  const common =
    "mt-2 w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-white/20 focus:ring-2 focus:ring-[var(--ring)]";

  return (
    <label className="block">
      <span className="text-sm text-white/70">{label}</span>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          rows={5}
          className={cn(common, "resize-none")}
        />
      ) : (
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          type={type}
          className={common}
        />
      )}
    </label>
  );
}

