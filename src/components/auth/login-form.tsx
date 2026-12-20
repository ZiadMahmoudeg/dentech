"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Lock, Mail } from "lucide-react";
import { signInAction } from "@/lib/auth-actions";
import { useI18n } from "@/components/language-provider";

export function LoginForm() {
  const { t } = useI18n();
  const [state, formAction, pending] = useActionState(signInAction, null);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <form action={formAction} noValidate>
      <div className="space-y-4">
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-sea"
          >
            {t.login.emailLabel}
          </label>
          <div className="relative mt-1.5">
            <Mail
              className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              id="email"
              name="email"
              type="text"
              inputMode="email"
              autoComplete="username"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={t.login.emailPlaceholder}
              className="w-full rounded-lg border border-line bg-surface py-2.5 ps-10 pe-4 text-sm text-sea placeholder:text-muted focus:border-primary focus:outline-none"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-sea"
            >
              {t.login.passwordLabel}
            </label>
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="btn btn-ghost px-0 py-0 text-xs font-medium text-primary"
            >
              {showPassword ? t.login.hide : t.login.show}
            </button>
          </div>
          <div className="relative mt-1.5">
            <Lock
              className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••••"
              className="w-full rounded-lg border border-line bg-surface py-2.5 ps-10 pe-4 text-sm text-sea placeholder:text-muted focus:border-primary focus:outline-none"
            />
          </div>
        </div>
      </div>

      {state?.error && (
        <p
          role="alert"
          className="mt-4 rounded-lg bg-warn-soft px-4 py-3 text-sm font-medium text-warn"
        >
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="btn btn-primary mt-6 w-full px-5 py-3.5"
      >
        {pending ? t.login.submitting : t.login.submit}
      </button>

      <p className="mt-5 text-center text-sm text-muted">
        {t.login.newHere}{" "}
        <Link
          href="/register"
          className="btn btn-ghost px-0 py-0 font-semibold text-primary"
        >
          {t.login.createLink}
        </Link>
      </p>
    </form>
  );
}
