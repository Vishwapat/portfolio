import { describe, expect, it } from "vitest";
import {
  buildEmailJsBody,
  type ContactInput,
  limits,
  looksLikeBot,
  readEmailJsConfig,
  validateContact,
} from "./contact";

const valid: ContactInput = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  message: "Hi Vishwa, we have a summer internship you might like.",
  company: "",
};

describe("validateContact", () => {
  it("accepts a complete message", () => {
    expect(validateContact(valid)).toEqual({});
  });

  it("flags every empty field", () => {
    const errors = validateContact({ name: " ", email: "", message: "", company: "" });
    expect(Object.keys(errors).sort()).toEqual(["email", "message", "name"]);
  });

  it("rejects malformed emails", () => {
    for (const email of ["ada", "ada@", "ada@example", "a da@example.com"]) {
      expect(validateContact({ ...valid, email }).email).toBeDefined();
    }
  });

  it("enforces message length bounds", () => {
    expect(validateContact({ ...valid, message: "hi" }).message).toBeDefined();
    const long = "x".repeat(limits.message + 1);
    expect(validateContact({ ...valid, message: long }).message).toBeDefined();
  });
});

describe("looksLikeBot", () => {
  it("passes a human paced submission", () => {
    expect(looksLikeBot(valid, 0, limits.minFillMs + 1)).toBe(false);
  });

  it("catches a filled honeypot", () => {
    expect(looksLikeBot({ ...valid, company: "spam inc" }, 0, 60_000)).toBe(true);
  });

  it("catches instant submissions", () => {
    expect(looksLikeBot(valid, 0, 100)).toBe(true);
  });
});

describe("readEmailJsConfig", () => {
  it("returns null until all three ids are set", () => {
    expect(readEmailJsConfig({})).toBeNull();
    expect(
      readEmailJsConfig({
        NEXT_PUBLIC_EMAILJS_SERVICE_ID: "s",
        NEXT_PUBLIC_EMAILJS_TEMPLATE_ID: "t",
      }),
    ).toBeNull();
  });

  it("reads and trims the ids", () => {
    expect(
      readEmailJsConfig({
        NEXT_PUBLIC_EMAILJS_SERVICE_ID: " s ",
        NEXT_PUBLIC_EMAILJS_TEMPLATE_ID: "t",
        NEXT_PUBLIC_EMAILJS_PUBLIC_KEY: "k",
      }),
    ).toEqual({ serviceId: "s", templateId: "t", publicKey: "k" });
  });
});

describe("buildEmailJsBody", () => {
  it("maps fields to the template variables and drops the honeypot", () => {
    const body = buildEmailJsBody(
      { serviceId: "s", templateId: "t", publicKey: "k" },
      { ...valid, name: "  Ada  " },
      new Date("2026-12-10T15:30:00Z"),
    );
    expect(body).toEqual({
      service_id: "s",
      template_id: "t",
      user_id: "k",
      template_params: {
        name: "Ada",
        email: valid.email,
        message: valid.message,
        time: expect.stringContaining("10:30"),
      },
    });
  });
});
