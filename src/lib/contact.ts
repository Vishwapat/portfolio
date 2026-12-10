/** contact form rules and the emailjs request, kept pure so they can be unit tested */

export const EMAILJS_ENDPOINT = "https://api.emailjs.com/api/v1.0/email/send";

export const limits = {
  name: 80,
  email: 254,
  message: 4000,
  minMessage: 10,
  /** humans take longer than this to fill the form; bots usually do not */
  minFillMs: 2500,
} as const;

export interface ContactInput {
  name: string;
  email: string;
  message: string;
  /** hidden honeypot, must stay empty */
  company: string;
}

export type ContactErrors = Partial<Record<"name" | "email" | "message", string>>;

export interface EmailJsConfig {
  serviceId: string;
  templateId: string;
  publicKey: string;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();

  if (!name) errors.name = "Please add your name.";
  else if (name.length > limits.name) errors.name = `Keep it under ${limits.name} characters.`;

  if (!email) errors.email = "Please add your email so I can reply.";
  else if (email.length > limits.email || !emailPattern.test(email))
    errors.email = "That email does not look right.";

  if (message.length < limits.minMessage)
    errors.message = `Please write at least ${limits.minMessage} characters.`;
  else if (message.length > limits.message)
    errors.message = `Keep it under ${limits.message} characters.`;

  return errors;
}

/** true when the submission looks automated: honeypot filled or sent too fast */
export function looksLikeBot(input: ContactInput, startedAt: number, now: number): boolean {
  return input.company.trim() !== "" || now - startedAt < limits.minFillMs;
}

/** reads emailjs ids from public env; null hides the form until all three are set */
export function readEmailJsConfig(env: Record<string, string | undefined>): EmailJsConfig | null {
  const serviceId = env.NEXT_PUBLIC_EMAILJS_SERVICE_ID?.trim();
  const templateId = env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim();
  const publicKey = env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim();
  if (!serviceId || !templateId || !publicKey) return null;
  return { serviceId, templateId, publicKey };
}

/** request body for the emailjs rest api; template variables are name, email, message, time */
export function buildEmailJsBody(config: EmailJsConfig, input: ContactInput, sentAt = new Date()) {
  return {
    service_id: config.serviceId,
    template_id: config.templateId,
    user_id: config.publicKey,
    template_params: {
      name: input.name.trim(),
      email: input.email.trim(),
      message: input.message.trim(),
      time: sentAt.toLocaleString("en-CA", {
        timeZone: "America/Toronto",
        dateStyle: "medium",
        timeStyle: "short",
      }),
    },
  };
}
