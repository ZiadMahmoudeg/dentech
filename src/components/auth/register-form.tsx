"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import type { ComponentType, SVGProps } from "react";
import { GraduationCap, Lock, Mail, User } from "lucide-react";
import { Tooth } from "@/components/icons/tooth";
import { signUpAction } from "@/lib/auth-actions";
import { useI18n } from "@/components/language-provider";

type Role = "trainee" | "provider";

export function RegisterForm() {
  const { t } = useI18n();
  const [state, formAction, pending] = useActionState(signUpAction, null);
  const [role, setRole] = useState<Role>("trainee");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const roleOptions: Array<{
    value: Role;
    label: string;
    description: string;
    icon: ComponentType<SVGProps<SVGSVGElement>>;
  }> = [
    {
      value: "trainee",
      label: t.register.trainee,
      description: t.register.traineeDesc,
      icon: GraduationCap,
    },
    {
      value: "provider",
      label: t.register.provider,
      description: t.register.providerDesc,
      icon: Tooth,
    },
  ];

  return (
    <form action={formAction} noValidate>
      <input type="hidden" name="role" value={role} />

      <fieldset>
        <legend className="text-sm font-medium text-sea">
          {t.register.joiningAs}
        </legend>
        <div className="mt-2 grid grid-cols-2 gap-3">
          {roleOptions.map((option) => {
            const Icon = option.icon;
            const selected = role === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => setRole(option.value)}
                aria-pressed={selected}
                className={`rounded-xl border p-4 text-start transition-colors ${
                  selected
                    ? "border-primary bg-primary-soft"
                    : "border-line bg-surface hover:border-primary/40"
                }`}
              >
                <Icon
                  className={`h-5 w-5 ${selected ? "text-primary" : "text-muted"}`}
                  aria-hidden="true"
                />
                <span className="mt-2.5 block text-sm font-semibold text-sea">
                  {option.label}
                </span>
                <span className="mt-1 block text-xs leading-snug text-muted">
                  {option.description}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-5 space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-sea">
            {t.register.fullName}
          </label>
          <div className="relative mt-1.5">
            <User
              className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder={t.register.fullNamePlaceholder}
              className="w-full rounded-lg border border-line bg-surface py-2.5 ps-10 pe-4 text-sm text-sea placeholder:text-muted focus:border-primary focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="register-email"
            className="block text-sm font-medium text-sea"
          >
            {t.register.emailLabel}
          </label>
          <div className="relative mt-1.5">
            <Mail
              className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              id="register-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={t.register.emailPlaceholder}
              className="w-full rounded-lg border border-line bg-surface py-2.5 ps-10 pe-4 text-sm text-sea placeholder:text-muted focus:border-primary focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="register-password"
            className="block text-sm font-medium text-sea"
          >
            {t.register.passwordLabel}
          </label>
          <div className="relative mt-1.5">
            <Lock
              className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              id="register-password"
              name="password"
              type="password"
              autoComplete="new-password"
              required
              minLength={8}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder={t.register.passwordPlaceholder}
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
        className="mt-6 w-full rounded-lg bg-primary px-5 py-3.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-deep disabled:cursor-not-allowed disabled:opacity-70"
      >
        {pending ? t.register.submitting : t.register.submit}
      </button>

      <p className="mt-5 text-center text-sm text-muted">
        {t.register.alreadyHave}{" "}
        <Link
          href="/login"
          className="font-semibold text-primary transition-colors hover:text-primary-deep"
        >
          {t.register.signInLink}
        </Link>
      </p>
    </form>
  );
}
