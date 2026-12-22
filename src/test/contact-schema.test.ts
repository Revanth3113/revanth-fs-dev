import { describe, expect, it } from "vitest";

import { contactSchema, isLikelySpam, MIN_FILL_TIME_MS } from "@/lib/contact-schema";

const valid = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  subject: "Project enquiry",
  message: "I'd like to talk about a migration project.",
  website: "",
  elapsedMs: 8000,
};

describe("contact form validation", () => {
  it("accepts a complete message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("requires name, a valid email, subject and message", () => {
    expect(contactSchema.safeParse({ ...valid, name: "  " }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, subject: "" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, message: "short" }).success).toBe(false);
  });

  it("rejects over-long input", () => {
    expect(contactSchema.safeParse({ ...valid, message: "x".repeat(2001) }).success).toBe(false);
  });
});

describe("contact form spam protection", () => {
  it("flags a filled hidden field", () => {
    expect(isLikelySpam({ website: "http://spam.example", elapsedMs: 60_000 })).toBe(true);
  });

  it("flags a form sent faster than a person could fill it", () => {
    expect(isLikelySpam({ website: "", elapsedMs: MIN_FILL_TIME_MS - 1 })).toBe(true);
  });

  it("lets a normal submission through", () => {
    expect(isLikelySpam({ website: "", elapsedMs: MIN_FILL_TIME_MS })).toBe(false);
  });
});
