"use client";

import { Field } from "@base-ui/react/field";
import { Form } from "@base-ui/react/form";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { topics } from "@/content/site";

const options = [...topics.map((t) => ({ key: t.key as string, label: t.title as string })), { key: "other", label: "Something else" }];

/**
 * Where submissions go. Set NEXT_PUBLIC_FORM_ENDPOINT to a form handler that
 * accepts a JSON POST and forwards to the address Amit specifies (Q34). Until
 * it is set there is no server: the form composes an email in the visitor's
 * own mail app and says so, rather than claiming the message was delivered.
 */
const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

const required = (message: string) => (value: unknown) => (String(value ?? "").trim() ? null : message);
const email = (value: unknown) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value ?? "").trim()) ? null : "Please enter an email address for the reply.";
const longEnough = (value: unknown) =>
  String(value ?? "").trim().length >= 10 ? null : "A sentence or two about what you have in mind is enough.";

export function ContactForm({ to }: { to: string }) {
  const requested = useSearchParams().get("topic");
  const initial = options.find((o) => o.key === requested)?.label ?? options[0].label;
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");

  if (state === "sent") {
    return (
      <p className="form-done" role="status">
        Thank you. Your message has reached Amit&rsquo;s office, and someone will get back to you.
      </p>
    );
  }

  return (
    <Form
      className="form"
      onFormSubmit={async (values) => {
        const v = values as Record<string, string>;
        if (!endpoint) {
          const subject = `${v.topic}: enquiry from amitdave.net`;
          const body = `${v.message}\n\n${v.name}${v.org ? `, ${v.org}` : ""}\n${v.email}`;
          toast.success("Opening your email app", { description: `If nothing opens, write to ${to} directly.` });
          window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
          return;
        }
        setState("sending");
        try {
          const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(v),
          });
          if (!res.ok) throw new Error(String(res.status));
          setState("sent");
        } catch {
          setState("idle");
          toast.error("Something went wrong.", { description: `Please email ${to} directly.` });
        }
      }}
    >
      <Field.Root name="name" validate={required("Please say who is writing.")} className="field">
        <Field.Label>Name</Field.Label>
        <Field.Control autoComplete="name" required />
        <Field.Error className="err" />
      </Field.Root>

      <Field.Root name="email" validate={email} className="field">
        <Field.Label>Email</Field.Label>
        <Field.Control type="email" inputMode="email" autoComplete="email" autoCapitalize="none" required />
        <Field.Error className="err" />
      </Field.Root>

      <Field.Root name="org" className="field">
        <Field.Label>Organisation (optional)</Field.Label>
        <Field.Control autoComplete="organization" />
      </Field.Root>

      <Field.Root name="topic" className="field">
        <Field.Label>Topic</Field.Label>
        <Field.Control
          render={
            <select defaultValue={initial} key={initial}>
              {options.map((o) => (
                <option key={o.key}>{o.label}</option>
              ))}
            </select>
          }
        />
      </Field.Root>

      <Field.Root name="message" validate={longEnough} className="field" data-wide="">
        <Field.Label>Message</Field.Label>
        <Field.Control render={<textarea rows={6} />} required />
        <Field.Error className="err" />
      </Field.Root>

      <div data-wide="">
        <button type="submit" className="btn" disabled={state === "sending"}>
          {state === "sending" ? "Sending" : "Send message"}
        </button>
      </div>
    </Form>
  );
}
