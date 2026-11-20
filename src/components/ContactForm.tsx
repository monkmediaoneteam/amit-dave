"use client";

import { Field } from "@base-ui/react/field";
import { Form } from "@base-ui/react/form";
import { toast } from "sonner";

const topics = [
  "Media and editorial",
  "Government and institutions",
  "Schools, parents and students",
  "Brands and collaborations",
  "Something else",
];

const required = (message: string) => (value: unknown) => (String(value ?? "").trim() ? null : message);
const email = (value: unknown) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value ?? "").trim()) ? null : "Please enter an email address I can reply to.";
const longEnough = (value: unknown) =>
  String(value ?? "").trim().length >= 10 ? null : "A sentence or two about what you have in mind is enough.";

/**
 * Base UI Form + Field own validation state, aria wiring and focus-on-first-error.
 * No server is involved: submitting opens the visitor's mail app with the message
 * composed, and Sonner confirms. Wiring a mail service needs credentials.
 */
export function ContactForm({ to }: { to: string }) {
  return (
    <Form
      className="form"
      onFormSubmit={(values) => {
        const v = values as Record<string, string>;
        const subject = `${v.topic}: enquiry from amitdave.net`;
        const body = `${v.message}\n\n${v.name}${v.org ? `, ${v.org}` : ""}\n${v.email}`;
        toast.success("Opening your email app", {
          description: `If nothing opens, write to ${to} directly.`,
        });
        window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      }}
    >
      <Field.Root name="name" validate={required("Please tell me who is writing.")} className="field">
        <Field.Label>Your name</Field.Label>
        <Field.Control autoComplete="name" required />
        <Field.Error className="err" />
      </Field.Root>

      <Field.Root name="email" validate={email} className="field">
        <Field.Label>Your email</Field.Label>
        <Field.Control type="email" inputMode="email" autoComplete="email" autoCapitalize="none" required />
        <Field.Error className="err" />
      </Field.Root>

      <Field.Root name="org" className="field">
        <Field.Label>Organisation (optional)</Field.Label>
        <Field.Control autoComplete="organization" />
      </Field.Root>

      <Field.Root name="topic" className="field">
        <Field.Label>What is this about</Field.Label>
        <Field.Control
          render={
            <select defaultValue={topics[0]}>
              {topics.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          }
        />
      </Field.Root>

      <Field.Root name="message" validate={longEnough} className="field">
        <Field.Label>Message</Field.Label>
        <Field.Control render={<textarea rows={5} />} required />
        <Field.Error className="err" />
      </Field.Root>

      <div>
        <button type="submit" className="btn">
          Compose the email <span aria-hidden="true">→</span>
        </button>
      </div>
    </Form>
  );
}
