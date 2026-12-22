import { z } from "zod";

// Shared by the form (browser) and the server function.
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(255, "Email must be 255 characters or fewer.")
    .email("Please enter a valid email address."),
  subject: z
    .string()
    .trim()
    .min(1, "Please enter a subject.")
    .max(150, "Subject must be 150 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters.")
    .max(2000, "Message must be 2000 characters or fewer."),
  // Spam protection: a hidden field people never fill, and how long the form was open.
  website: z.string().max(200).default(""),
  elapsedMs: z.number().int().min(0).max(86_400_000).default(0),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const MIN_FILL_TIME_MS = 3000;

/** A submission is treated as spam when the hidden field is filled or the form was sent implausibly fast. */
export function isLikelySpam(input: Pick<ContactInput, "website" | "elapsedMs">): boolean {
  return input.website.trim().length > 0 || input.elapsedMs < MIN_FILL_TIME_MS;
}
