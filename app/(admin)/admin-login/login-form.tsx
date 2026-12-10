"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { LockKeyhole, Mail } from "lucide-react";

import { loginAdmin, type LoginState } from "./actions";

const initialState: LoginState = {};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      className="mt-2 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-[var(--color-gold)] px-5 text-sm font-semibold text-[var(--color-navy-deep)] transition hover:bg-[var(--color-gold-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] disabled:cursor-not-allowed disabled:opacity-60"
      disabled={pending}
      type="submit"
    >
      {pending ? "Signing in…" : "Sign in securely"}
    </button>
  );
}

export function LoginForm() {
  const [state, formAction] = useActionState(loginAdmin, initialState);

  return (
    <form action={formAction} className="mt-8 space-y-5">
      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor="email">
          Admin email
        </label>
        <div className="relative">
          <Mail
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400"
          />
          <input
            autoCapitalize="none"
            autoComplete="username"
            className="min-h-12 w-full rounded-md border border-slate-300 bg-white py-3 pl-12 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[var(--color-focus)] focus:ring-2 focus:ring-[var(--color-focus)]/15"
            id="email"
            inputMode="email"
            maxLength={254}
            name="email"
            placeholder="admin@alaini.ae"
            required
            type="email"
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor="password">
          Password
        </label>
        <div className="relative">
          <LockKeyhole
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400"
          />
          <input
            autoComplete="current-password"
            className="min-h-12 w-full rounded-md border border-slate-300 bg-white py-3 pl-12 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[var(--color-focus)] focus:ring-2 focus:ring-[var(--color-focus)]/15"
            id="password"
            maxLength={128}
            name="password"
            placeholder="Enter your password"
            required
            type="password"
          />
        </div>
      </div>

      {state.error ? (
        <p
          aria-live="polite"
          className="rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-200"
          role="alert"
        >
          {state.error}
        </p>
      ) : null}

      <SubmitButton />
    </form>
  );
}
