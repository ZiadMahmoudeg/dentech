import type { Metadata } from "next";
import { Logo } from "@/components/logo";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Create account",
};

export default function RegisterPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-center px-6 py-16 lg:py-24">
      <div className="w-full max-w-md">
        <div className="flex justify-center">
          <Logo />
        </div>

        <div className="mt-8 rounded-2xl border border-line bg-surface p-8">
          <h1 className="text-center text-2xl font-semibold tracking-tight text-sea">
            Create your account
          </h1>
          <p className="mt-2 text-center text-sm text-muted">
            Free for trainees. Providers pay only when they post.
          </p>

          <div className="mt-7">
            <RegisterForm />
          </div>
        </div>
      </div>
    </div>
  );
}
