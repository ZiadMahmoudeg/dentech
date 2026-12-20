"use client";

import { Logo } from "@/components/logo";
import { RegisterForm } from "@/components/auth/register-form";
import { useI18n } from "@/components/language-provider";

export function RegisterCard() {
  const { t } = useI18n();

  return (
    <div className="mx-auto flex max-w-6xl flex-col items-center px-6 py-16 lg:py-24">
      <div className="w-full max-w-md">
        <div className="flex justify-center">
          <Logo />
        </div>

        <div className="mt-8 rounded-2xl border border-line bg-surface p-8">
          <h1 className="text-center text-2xl font-semibold tracking-tight text-sea">
            {t.register.title}
          </h1>
          <p className="mt-2 text-center text-sm text-muted">
            {t.register.subtitle}
          </p>

          <div className="mt-7">
            <RegisterForm />
          </div>
        </div>
      </div>
    </div>
  );
}
