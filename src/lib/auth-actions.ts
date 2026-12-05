"use server";

import { redirect } from "next/navigation";
import {
  authenticateUser,
  createSession,
  destroyCurrentSession,
  normalizeRole,
  registerUser,
} from "./auth";
import { ADMIN_USERNAME } from "./db";

export type AuthFormState = { error: string } | null;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function signInAction(
  _state: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Enter your email and password to continue." };
  }
  if (email !== ADMIN_USERNAME && !EMAIL_PATTERN.test(email)) {
    return { error: "That email address doesn't look right." };
  }

  const result = authenticateUser(email, password);
  if ("error" in result) {
    return { error: result.error };
  }

  await createSession(result.userId);
  redirect("/dashboard");
}

export async function signUpAction(
  _state: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  const password = String(formData.get("password") ?? "");
  const role = normalizeRole(formData.get("role"));

  if (!name || !email || !password) {
    return { error: "Fill in your name, email, and password to continue." };
  }
  if (!EMAIL_PATTERN.test(email)) {
    return { error: "That email address doesn't look right." };
  }
  if (password.length < 8) {
    return { error: "Password must be at least 8 characters." };
  }

  const result = registerUser({ name, email, password, role });
  if ("error" in result) {
    return { error: result.error };
  }

  await createSession(result.userId);
  redirect("/dashboard");
}

export async function signOutAction(): Promise<void> {
  await destroyCurrentSession();
  redirect("/login");
}
