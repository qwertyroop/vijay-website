"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const SUCCESS_MESSAGE =
  "You're in. Check your inbox to confirm your email and join the journey.";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [invalid, setInvalid] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setInvalid(false);
    setError("");

    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!isValid) {
      setInvalid(true);
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email_address: trimmed }),
      });

      if (!response.ok) {
        throw new Error("Subscription request failed");
      }

      setSuccess(true);
      setEmail("");
    } catch {
      setError("Something went wrong. Please check your email and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      className="flex w-full flex-col items-start gap-3.5"
      aria-labelledby="newsletter-title"
    >
      <p className="max-w-prose text-sm font-light leading-relaxed text-white/90 sm:text-base">
        I share what I&apos;m building, what I&apos;m learning, and the lessons
        I pick up along the way.
      </p>

      <h2
        id="newsletter-title"
        className="text-base font-normal tracking-tight text-white"
      >
        Join my journey
      </h2>

      {success ? (
        <p className="text-sm font-light text-white/80" role="status">
          {SUCCESS_MESSAGE}
        </p>
      ) : (
        <form className="w-full max-w-sm" onSubmit={handleSubmit} noValidate>
          <FieldGroup className="gap-3">
            <Field data-invalid={invalid ? "true" : undefined}>
              <FieldLabel htmlFor="newsletter-email" className="sr-only">
                Email address
              </FieldLabel>
              <div className="flex flex-col gap-2 sm:flex-row">
                <Input
                  id="newsletter-email"
                  type="email"
                  name="email_address"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (invalid || error) {
                      setInvalid(false);
                      setError("");
                    }
                  }}
                  placeholder="name@email.com"
                  autoComplete="email"
                  aria-label="Email address"
                  aria-invalid={invalid}
                  required
                  disabled={submitting}
                  className={cn(
                    "landing-input flex-1",
                    invalid && "animate-shake border-destructive/50"
                  )}
                />
                <Button
                  type="submit"
                  variant="secondary"
                  disabled={submitting}
                  className="landing-control h-11 shrink-0 px-5 font-normal! hover:scale-[1.02]"
                >
                  {submitting ? "Signing up…" : "Sign up"}
                </Button>
              </div>
            </Field>

            {error ? (
              <FieldDescription
                className="text-destructive"
                role="alert"
                aria-live="polite"
              >
                {error}
              </FieldDescription>
            ) : null}
          </FieldGroup>
        </form>
      )}
    </section>
  );
}
