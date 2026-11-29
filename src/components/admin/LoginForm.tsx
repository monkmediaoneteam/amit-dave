"use client";

import { useActionState } from "react";
import { login } from "@/app/admin/actions";

export function LoginForm() {
  const [error, action, pending] = useActionState(login, null);
  return (
    <form action={action} className="ad-login-form">
      <label className="ad-label" htmlFor="password">
        Password
      </label>
      <input id="password" name="password" type="password" className="ad-input" autoComplete="current-password" required autoFocus />
      {error ? (
        <p className="ad-error" role="alert">
          {error}
        </p>
      ) : null}
      <button type="submit" className="ad-btn" data-primary="" disabled={pending}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
