"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import type { ComponentType, SVGProps } from "react";
import { GraduationCap, Lock, Mail, User } from "lucide-react";
import { Tooth } from "@/components/icons/tooth";
import { signUpAction } from "@/lib/auth-actions";

type Role = "trainee" | "provider";

const roleOptions: Array<{
  value: Role;
  label: string;
  description: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}> = [
  {
    value: "trainee",
    label: "Trainee",
    description: "Dentistry or prosthetics student / graduate",
    icon: GraduationCap,
  },
  {
    value: "provider",
    label: "Training provider",
    description: "Dentist, clinic, center, or laboratory",
    icon: Tooth,
  },
];

export function RegisterForm() {
  const [state, formAction, pending] = useActionState(signUpAction, null);
  const [role, setRole] = useState<Role>("trainee");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <form action={formAction} noValidate>
      <input type="hidden" name="role" value={role} />

      <fieldset>
        <legend className="text-sm font-medium text-sea">
          I am joining as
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
                className={`rounded-xl border p-4 text-left transition-colors ${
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
            Full name
          </label>
          <div className="relative mt-1.5">
            <User
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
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
              placeholder="Your full name"
              className="w-full rounded-lg border border-line bg-surface py-2.5 pl-10 pr-4 text-sm text-sea placeholder:text-muted focus:border-primary focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="register-email"
            className="block text-sm font-medium text-sea"
          >
            Email
          </label>
          <div className="relative mt-1.5">
            <Mail
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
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
              placeholder="you@university.edu"
              className="w-full rounded-lg border border-line bg-surface py-2.5 pl-10 pr-4 text-sm text-sea placeholder:text-muted focus:border-primary focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="register-password"
            className="block text-sm font-medium text-sea"
          >
            Password
          </label>
          <div className="relative mt-1.5">
            <Lock
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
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
              placeholder="At least 8 characters"
              className="w-full rounded-lg border border-line bg-surface py-2.5 pl-10 pr-4 text-sm text-sea placeholder:text-muted focus:border-primary focus:outline-none"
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
        {pending ? "Creating account…" : "Create account"}
      </button>

      <p className="mt-5 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-primary transition-colors hover:text-primary-deep"
        >
          Sign in
        </Link>
      </p>
    </form>
  );
}
