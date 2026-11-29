"use client";

import { Eye, EyeOff } from "lucide-react";
import { useActionState, useState } from "react";
import { login } from "@/app/admin/actions";

/**
 * Email and password. The eye button reveals the password so it can be checked
 * before submitting. The email is kept in state so a wrong password does not
 * clear it (React resets uncontrolled fields after a form action).
 */
export function LoginForm() {
  const [error, action, pending] = useActionState(login, null);
  const [email, setEmail] = useState("");
  const [show, setShow] = useState(false);

  return (
    <form action={action} className="ad-login-form">
      <div className="ad-field">
        <label className="ad-label" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          className="ad-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoFocus
        />
      </div>

      <div className="ad-field">
        <label className="ad-label" htmlFor="password">
          Password
        </label>
        <div className="ad-pass">
          <input
            id="password"
            name="password"
            type={show ? "text" : "password"}
            autoComplete="current-password"
            autoCapitalize="none"
            spellCheck={false}
            className="ad-input"
            required
          />
          <button
            type="button"
            className="ad-peek"
            aria-label={show ? "Hide password" : "Show password"}
            aria-pressed={show}
            onClick={() => setShow((s) => !s)}
          >
            {show ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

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
