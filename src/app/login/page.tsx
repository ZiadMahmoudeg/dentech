import type { Metadata } from "next";
import { Logo } from "@/components/logo";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Sign in",
};

export default function LoginPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-center px-6 py-16 lg:py-24">
      <div className="w-full max-w-md">
        <div className="flex justify-center">
          <Logo />
        </div>

        <div className="mt-8 rounded-2xl border border-line bg-surface p-8">
          <h1 className="text-center text-2xl font-semibold tracking-tight text-sea">
            Welcome back
          </h1>
          <p className="mt-2 text-center text-sm text-muted">
            Sign in to your trainee or provider account.
          </p>

          <div className="mt-7">
            <LoginForm />
          </div>
        </div>

        <p className="mt-6 rounded-lg border border-dashed border-line bg-frost px-4 py-3 text-center text-xs leading-relaxed text-muted">
          Demo account ·{" "}
          <span className="font-medium text-sea">demo@denttrain.com</span> ·{" "}
          <span className="font-medium text-sea">demo1234</span>
        </p>

        <p className="mt-4 text-center text-xs leading-relaxed text-muted">
          By continuing you agree to DentTrain&apos;s terms of service and
          privacy policy.
        </p>
      </div>
    </div>
  );
}
