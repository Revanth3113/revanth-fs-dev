import { useEffect, useRef, useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitContact } from "@/lib/contact.functions";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { profile } from "@/lib/content";

type FieldName = "name" | "email" | "subject" | "message";
type Values = Record<FieldName, string>;

const emptyValues: Values = { name: "", email: "", subject: "", message: "" };
const fieldOrder: readonly FieldName[] = ["name", "email", "subject", "message"];

const inputFields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name", maxLength: 100 },
  { name: "email", label: "Email", type: "email", autoComplete: "email", maxLength: 255 },
  { name: "subject", label: "Subject", type: "text", autoComplete: "off", maxLength: 150 },
] as const;

const controlClass = "bg-background focus-visible:ring-2 aria-[invalid=true]:border-destructive";

export function ContactForm() {
  const [values, setValues] = useState<Values>(emptyValues);
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Partial<Values>>({});
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const startedAt = useRef(0);
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const submit = useServerFn(submitContact);
  const mutation = useMutation({
    mutationFn: (input: ContactInput) => submit({ data: input }),
    onSuccess: (result) => setStatus(result.ok ? "success" : "error"),
    onError: () => setStatus("error"),
  });

  const setField = (name: FieldName, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[name];
        return next;
      });
    }
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (mutation.isPending) return;

    const parsed = contactSchema.safeParse({
      ...values,
      website,
      elapsedMs: Date.now() - startedAt.current,
    });

    if (!parsed.success) {
      const next: Partial<Values> = {};
      for (const issue of parsed.error.issues) {
        const key = fieldOrder.find((field) => field === issue.path[0]);
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      const first = fieldOrder.find((field) => next[field]);
      if (first) document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    setErrors({});
    setStatus("idle");
    mutation.mutate(parsed.data);
  };

  const reset = () => {
    setValues(emptyValues);
    setWebsite("");
    setErrors({});
    setStatus("idle");
    startedAt.current = Date.now();
  };

  if (status === "success") {
    return (
      <div role="status" className="rounded-xl border border-primary/60 bg-card p-8">
        <CircleCheck aria-hidden="true" className="size-8 text-primary" />
        <h3 ref={successRef} tabIndex={-1} className="mt-4 text-xl font-semibold">
          Message sent
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Thanks for reaching out. Your message has been received.
        </p>
        <Button type="button" variant="outline" className="mt-6" onClick={reset}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-label="Contact form"
      className="relative rounded-xl border bg-card p-6 sm:p-8"
    >
      <p className="text-sm text-muted-foreground">All fields are required.</p>

      <div className="mt-6 grid gap-5">
        {inputFields.map((field) => {
          const error = errors[field.name];
          return (
            <div key={field.name} className="grid gap-2">
              <Label htmlFor={`contact-${field.name}`}>{field.label}</Label>
              <Input
                id={`contact-${field.name}`}
                name={field.name}
                type={field.type}
                autoComplete={field.autoComplete}
                maxLength={field.maxLength}
                required
                value={values[field.name]}
                onChange={(event) => setField(field.name, event.target.value)}
                aria-invalid={error ? true : false}
                aria-describedby={error ? `contact-${field.name}-error` : undefined}
                className={`h-11 ${controlClass}`}
              />
              {error ? (
                <p id={`contact-${field.name}-error`} className="text-sm text-destructive">
                  {error}
                </p>
              ) : null}
            </div>
          );
        })}

        <div className="grid gap-2">
          <Label htmlFor="contact-message">Message</Label>
          <Textarea
            id="contact-message"
            name="message"
            rows={6}
            maxLength={2000}
            required
            value={values.message}
            onChange={(event) => setField("message", event.target.value)}
            aria-invalid={errors.message ? true : false}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            className={controlClass}
          />
          {errors.message ? (
            <p id="contact-message-error" className="text-sm text-destructive">
              {errors.message}
            </p>
          ) : null}
        </div>
      </div>

      {/* Spam trap: hidden from people and assistive technology; bots that fill it are not emailed. */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      {status === "error" ? (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-lg border border-destructive/60 p-4 text-sm"
        >
          <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-destructive" />
          <p>
            Your message couldn't be sent. Please try again, or email{" "}
            <a href={`mailto:${profile.email}`} className="font-medium text-primary underline">
              {profile.email}
            </a>{" "}
            directly.
          </p>
        </div>
      ) : null}

      <Button type="submit" className="mt-7 w-full sm:w-auto" disabled={mutation.isPending}>
        {mutation.isPending ? (
          <>
            <LoaderCircle aria-hidden="true" className="animate-spin" />
            Sending…
          </>
        ) : (
          <>
            <Send aria-hidden="true" />
            Send message
          </>
        )}
      </Button>
    </form>
  );
}
