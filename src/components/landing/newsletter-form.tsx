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
import {
  KIT_FORM_ACTION,
  KIT_FORM_ID,
  KIT_FORM_OPTIONS,
  KIT_FORM_UID,
  KIT_SUCCESS_MESSAGE,
} from "@/lib/kit";
import { cn } from "@/lib/utils";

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
          Accept: "application/json",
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
      className="landing-newsletter flex w-full flex-col items-start gap-3.5 text-white"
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
        <p
          className="max-w-sm rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm font-light leading-relaxed text-white/90"
          role="status"
        >
          {KIT_SUCCESS_MESSAGE}
        </p>
      ) : (
        <form
          className="seva-form formkit-form w-full max-w-sm"
          action={KIT_FORM_ACTION}
          method="post"
          data-sv-form={KIT_FORM_ID}
          data-uid={KIT_FORM_UID}
          data-format="inline"
          data-version="5"
          data-options={JSON.stringify(KIT_FORM_OPTIONS)}
          onSubmit={handleSubmit}
          noValidate
        >
          <ul
            className="formkit-alert formkit-alert-error sr-only"
            data-element="errors"
            data-group="alert"
            aria-live="polite"
          />

          <FieldGroup className="gap-3">
            <Field data-invalid={invalid ? "true" : undefined}>
              <FieldLabel htmlFor="newsletter-email" className="sr-only">
                Email address
              </FieldLabel>
              <div
                className="newsletter-fields formkit-fields flex flex-col gap-2 sm:flex-row"
                data-element="fields"
                data-stacked="false"
              >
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
                    "formkit-input landing-input flex-1",
                    invalid && "animate-shake border-destructive/50"
                  )}
                />
                <Button
                  type="submit"
                  variant="secondary"
                  disabled={submitting}
                  data-element="submit"
                  className="formkit-submit landing-control h-11 shrink-0 px-5 font-normal! hover:scale-[1.02]"
                >
                  <span className="submit-label">
                    {submitting ? "Signing up…" : "Sign up"}
                  </span>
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
