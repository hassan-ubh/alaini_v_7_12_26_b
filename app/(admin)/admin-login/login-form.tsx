// "use client";

// import { useActionState } from "react";
// import { useFormStatus } from "react-dom";
// import { LockKeyhole, Mail } from "lucide-react";

// import { loginAdmin, type LoginState } from "./actions";

// const initialState: LoginState = {};

// function SubmitButton() {
//   const { pending } = useFormStatus();

//   return (
//     <button
//       className="mt-2 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-[var(--color-gold)] px-5 text-sm font-semibold text-[var(--color-navy-deep)] transition hover:bg-[var(--color-gold-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] disabled:cursor-not-allowed disabled:opacity-60"
//       disabled={pending}
//       type="submit"
//     >
//       {pending ? "Signing in…" : "Sign in securely"}
//     </button>
//   );
// }

// export function LoginForm() {
//   const [state, formAction] = useActionState(loginAdmin, initialState);

//   return (
//     <form action={formAction} className="mt-8 space-y-5">
//       <div>
//         <label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor="email">
//           Admin email
//         </label>
//         <div className="relative">
//           <Mail
//             aria-hidden="true"
//             className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400"
//           />
//           <input
//             autoCapitalize="none"
//             autoComplete="username"
//             className="min-h-12 w-full rounded-md border border-slate-300 bg-white py-3 pl-12 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[var(--color-focus)] focus:ring-2 focus:ring-[var(--color-focus)]/15"
//             id="email"
//             inputMode="email"
//             maxLength={254}
//             name="email"
//             placeholder="admin@alaini.ae"
//             required
//             type="email"
//           />
//         </div>
//       </div>

//       <div>
//         <label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor="password">
//           Password
//         </label>
//         <div className="relative">
//           <LockKeyhole
//             aria-hidden="true"
//             className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400"
//           />
//           <input
//             autoComplete="current-password"
//             className="min-h-12 w-full rounded-md border border-slate-300 bg-white py-3 pl-12 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[var(--color-focus)] focus:ring-2 focus:ring-[var(--color-focus)]/15"
//             id="password"
//             maxLength={128}
//             name="password"
//             placeholder="Enter your password"
//             required
//             type="password"
//           />
//         </div>
//       </div>

//       {state.error ? (
//         <p
//           aria-live="polite"
//           className="rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-200"
//           role="alert"
//         >
//           {state.error}
//         </p>
//       ) : null}

//       <SubmitButton />
//     </form>
//   );
// }

"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import {
  LockKeyhole,
  Mail,
  Eye,
  EyeOff,
  LoaderCircle,
  ArrowRight,
} from "lucide-react";

import { loginAdmin, type LoginState } from "./actions";

const initialState: LoginState = {};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      className="group mt-3 inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-brand-500)] px-5 text-sm font-semibold text-white shadow-[var(--shadow-purple)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--color-brand-600)] hover:shadow-[0_10px_30px_rgba(154,99,238,0.25)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-brand-300)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
      disabled={pending}
      type="submit"
    >
      {pending ? (
        <>
          <LoaderCircle className="size-4 animate-spin" />
          Signing in...
        </>
      ) : (
        <>
          Sign in securely
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </>
      )}
    </button>
  );
}

export function LoginForm() {
  const [state, formAction] = useActionState(
    loginAdmin,
    initialState
  );

  const [showPassword, setShowPassword] = useState(false);

  return (
    <form action={formAction} className="space-y-5">

      {/* Email */}
      <div>
        <label
          className="mb-2 block text-sm font-medium text-white/75"
          htmlFor="email"
        >
          Admin email
        </label>

        <div className="group relative">

          <Mail
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-white/35 transition-colors group-focus-within:text-[var(--color-brand-300)]"
          />

          <input
            autoCapitalize="none"
            autoComplete="username"
            className="min-h-13 w-full rounded-xl border border-white/10 bg-[var(--color-plum-900)]/80 py-3 pl-12 pr-4 text-sm text-white outline-none transition-all duration-200 placeholder:text-white/25 hover:border-white/20 focus:border-[var(--color-brand-400)] focus:ring-2 focus:ring-[var(--color-brand-500)]/20"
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

      {/* Password */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <label
            className="block text-sm font-medium text-white/75"
            htmlFor="password"
          >
            Password
          </label>
        </div>

        <div className="group relative">

          <LockKeyhole
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-white/35 transition-colors group-focus-within:text-[var(--color-brand-300)]"
          />

          <input
            autoComplete="current-password"
            className="min-h-13 w-full rounded-xl border border-white/10 bg-[var(--color-plum-900)]/80 py-3 pl-12 pr-12 text-sm text-white outline-none transition-all duration-200 placeholder:text-white/25 hover:border-white/20 focus:border-[var(--color-brand-400)] focus:ring-2 focus:ring-[var(--color-brand-500)]/20"
            id="password"
            maxLength={128}
            name="password"
            placeholder="Enter your password"
            required
            type={showPassword ? "text" : "password"}
          />

          <button
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-md text-white/35 transition-colors hover:text-[var(--color-brand-300)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-400)]"
            onClick={() => setShowPassword((value) => !value)}
            type="button"
          >
            {showPassword ? (
              <EyeOff aria-hidden="true" className="size-[18px]" />
            ) : (
              <Eye aria-hidden="true" className="size-[18px]" />
            )}
          </button>

        </div>
      </div>

      {/* Error */}
      {state.error ? (
        <div
          aria-live="polite"
          className="flex items-start gap-3 rounded-xl border border-[var(--color-danger)]/25 bg-[var(--color-danger)]/10 px-4 py-3"
          role="alert"
        >
          <div className="mt-0.5 size-2 shrink-0 rounded-full bg-[var(--color-danger)]" />

          <p className="text-sm leading-5 text-[#FCA5A5]">
            {state.error}
          </p>
        </div>
      ) : null}

      {/* Submit */}
      <SubmitButton />

    </form>
  );
}
