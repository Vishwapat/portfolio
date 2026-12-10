"use client";

import { type FormEvent, useId, useRef, useState } from "react";
import { ArrowRight } from "@/components/ui/icons";
import {
  buildEmailJsBody,
  type ContactErrors,
  type ContactInput,
  EMAILJS_ENDPOINT,
  type EmailJsConfig,
  limits,
  looksLikeBot,
  validateContact,
} from "@/lib/contact";
import { cn } from "@/lib/cn";

type Status = "idle" | "sending" | "sent" | "failed";

const field =
  "block w-full border-0 bg-transparent px-0 py-2 text-fg placeholder:text-muted/70 focus:outline-none focus-visible:outline-none";

function read(form: HTMLFormElement): ContactInput {
  const data = new FormData(form);
  const get = (key: string) => String(data.get(key) ?? "");
  return {
    name: get("name"),
    email: get("email"),
    message: get("message"),
    company: get("company"),
  };
}

/** sends a message through the emailjs rest api; no backend, no extra dependency */
export function ContactForm({ config }: { config: EmailJsConfig }) {
  const id = useId();
  const startedAt = useRef<number | null>(null);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  const markStart = () => {
    startedAt.current ??= Date.now();
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const input = read(form);

    const found = validateContact(input);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    // pretend success for bots so they do not retry
    if (looksLikeBot(input, startedAt.current ?? Date.now(), Date.now())) {
      setStatus("sent");
      form.reset();
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(EMAILJS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(buildEmailJsBody(config, input)),
      });
      if (!response.ok) throw new Error(`emailjs ${response.status}`);
      setStatus("sent");
      form.reset();
      startedAt.current = null;
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="py-10">
        <p className="label">Message received</p>
        <p className="mt-4 max-w-[40ch] font-serif text-3xl md:text-4xl">
          Thanks. I read every message and usually reply within two days.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="link-draw mt-8 min-h-11 text-sm text-muted hover:text-fg"
        >
          Send another message
        </button>
      </div>
    );
  }

  const rows = [
    { key: "name", label: "Name", type: "text", autoComplete: "name", max: limits.name },
    { key: "email", label: "Email", type: "email", autoComplete: "email", max: limits.email },
  ] as const;

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      onFocus={markStart}
      aria-label="Contact form"
      className="relative"
    >
      {rows.map((row, i) => (
        <div
          key={row.key}
          className="grid gap-2 border-b border-rule py-5 transition-colors focus-within:border-accent has-[[aria-invalid=true]]:border-accent md:grid-cols-[3rem_12rem_1fr] md:items-baseline md:gap-8"
        >
          <span className="label tabular hidden md:block" aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          <label htmlFor={`${id}-${row.key}`} className="label">
            {row.label}
          </label>
          <div>
            <input
              id={`${id}-${row.key}`}
              name={row.key}
              type={row.type}
              autoComplete={row.autoComplete}
              maxLength={row.max}
              required
              aria-invalid={errors[row.key] ? true : undefined}
              aria-describedby={errors[row.key] ? `${id}-${row.key}-error` : undefined}
              className={field}
            />
            {errors[row.key] ? (
              <p id={`${id}-${row.key}-error`} className="mt-2 text-sm text-accent">
                {errors[row.key]}
              </p>
            ) : null}
          </div>
        </div>
      ))}

      <div className="grid gap-2 border-b border-rule py-5 transition-colors focus-within:border-accent has-[[aria-invalid=true]]:border-accent md:grid-cols-[3rem_12rem_1fr] md:gap-8">
        <span className="label tabular hidden pt-3 md:block" aria-hidden="true">
          03
        </span>
        <label htmlFor={`${id}-message`} className="label md:pt-3">
          Message
        </label>
        <div>
          <textarea
            id={`${id}-message`}
            name="message"
            rows={6}
            maxLength={limits.message}
            required
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? `${id}-message-error` : undefined}
            className={cn(field, "resize-y leading-relaxed")}
          />
          {errors.message ? (
            <p id={`${id}-message-error`} className="mt-2 text-sm text-accent">
              {errors.message}
            </p>
          ) : null}
        </div>
      </div>

      {/* honeypot, hidden from people and screen readers */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${id}-company`}>Company</label>
        <input id={`${id}-company`} name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 pt-8 md:flex-row md:items-center md:justify-between">
        <p aria-live="polite" className="min-h-6 text-sm text-muted">
          {status === "sending" ? "Sending..." : null}
          {status === "failed" ? (
            <span className="text-accent">
              That did not go through. Please try again, or reach me on LinkedIn.
            </span>
          ) : null}
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex min-h-11 items-center justify-between gap-6 border border-fg bg-fg px-5 py-3 text-sm font-medium tracking-tight text-bg transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-accent-ink disabled:opacity-60"
        >
          <span>{status === "sending" ? "Sending" : "Send message"}</span>
          <span className="transition-transform duration-200 group-hover:translate-x-0.5">
            <ArrowRight />
          </span>
        </button>
      </div>
    </form>
  );
}
