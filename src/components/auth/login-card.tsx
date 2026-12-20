"use client";

import { Logo } from "@/components/logo";
import { LoginForm } from "@/components/auth/login-form";
import { useI18n } from "@/components/language-provider";

export function LoginCard() {
  const { t } = useI18n();

  return (
    <div className="mx-auto flex max-w-6xl flex-col items-center px-6 py-16 lg:py-24">
      <div className="w-full max-w-md">
        <div className="flex justify-center">
          <Logo />
        </div>

        <div className="mt-8 rounded-2xl border border-line bg-surface p-8">
          <h1 className="text-center text-2xl font-semibold tracking-tight text-sea">
            {t.login.title}
          </h1>
          <p className="mt-2 text-center text-sm text-muted">
            {t.login.subtitle}
          </p>

          <div className="mt-7">
            <LoginForm />
          </div>
        </div>

        <div className="mt-6 space-y-2 rounded-lg border border-dashed border-line bg-frost px-4 py-3 text-center text-xs leading-relaxed text-muted">
          <p>
            {t.login.demoHint} ·{" "}
            <span className="font-medium text-sea">demo@denttrain.com</span> /{" "}
            <span className="font-medium text-sea">demo1234</span>
          </p>
          <p>
            {t.login.doctorHint} ·{" "}
            <span className="font-medium text-sea">doctor@dentech.com</span> /{" "}
            <span className="font-medium text-sea">doctor1234</span>
          </p>
          <p>
            {t.login.ownerHint} ·{" "}
            <span className="font-medium text-sea">admin</span> /{" "}
            <span className="font-medium text-sea">admin</span>
          </p>
        </div>

        <p className="mt-4 text-center text-xs leading-relaxed text-muted">
          {t.login.terms}
        </p>
      </div>
    </div>
  );
}
