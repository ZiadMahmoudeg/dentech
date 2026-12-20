"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSessionUser } from "./auth";
import { getDb } from "./db";
import type { ApplicationStatus, LogStatus } from "./entities";
import type { Opportunity, Track } from "./mock-data";

export type ActionState = { error?: string; success?: boolean } | null;

function formatTodayLabel(): string {
  return new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatDayLabel(): string {
  return new Date().toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

export async function applyToOpportunityAction(
  opportunityId: string,
): Promise<void> {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login");
  }

  const db = getDb();
  const existing = db
    .prepare(
      "SELECT id FROM applications WHERE user_id = ? AND opportunity_id = ?",
    )
    .get(user.id, opportunityId);

  if (!existing) {
    db.prepare(
      "INSERT INTO applications (id, user_id, opportunity_id, status, applied_at) VALUES (?, ?, ?, ?, ?)",
    ).run(randomUUID(), user.id, opportunityId, "Submitted", formatTodayLabel());
  }

  revalidatePath(`/opportunities/${opportunityId}`);
  revalidatePath("/dashboard");
}

export async function createOpportunityAction(
  _state: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await getSessionUser();
  if (!user || (user.role !== "provider" && user.role !== "admin")) {
    return { error: "Only doctor/lab or admin accounts can publish opportunities." };
  }

  const title = String(formData.get("title") ?? "").trim();
  const provider = String(formData.get("provider") ?? "").trim();
  const providerType = String(
    formData.get("providerType") ?? "Dental Clinic",
  ) as Opportunity["providerType"];
  const track = (formData.get("track") === "Prosthetics"
    ? "Prosthetics"
    : "Clinical") as Track;
  const specialty = String(formData.get("specialty") ?? "General dentistry").trim();
  const city = String(formData.get("city") ?? "Cairo").trim();
  const schedule = String(formData.get("schedule") ?? "Sat, Mon, Wed — mornings").trim();
  const summary = String(formData.get("summary") ?? "").trim();

  const seats = Math.max(1, Math.min(20, Number(formData.get("seats") ?? 2) || 2));
  const hoursPerWeek = Math.max(
    1,
    Math.min(48, Number(formData.get("hoursPerWeek") ?? 12) || 12),
  );
  const durationWeeks = Math.max(
    1,
    Math.min(52, Number(formData.get("durationWeeks") ?? 12) || 12),
  );
  const totalHours = hoursPerWeek * durationWeeks;

  if (!title || !provider || !summary) {
    return { error: "Fill in title, provider name, and summary." };
  }

  const id = `opp-${randomUUID().slice(0, 8)}`;
  getDb()
    .prepare(
      `INSERT INTO opportunities (
        id, owner_id, title, provider, provider_type, track, specialty, city,
        seats, seats_taken, hours_per_week, total_hours, duration_weeks,
        schedule, verified, posted_ago, summary, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?, ?, ?, 1, 'Just now', ?, ?)`,
    )
    .run(
      id,
      user.id,
      title,
      provider,
      providerType,
      track,
      specialty || "General dentistry",
      city || "Cairo",
      seats,
      hoursPerWeek,
      totalHours,
      durationWeeks,
      schedule || "Flexible",
      summary,
      new Date().toISOString(),
    );

  revalidatePath("/");
  revalidatePath("/opportunities");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function deleteOpportunityAction(
  opportunityId: string,
): Promise<void> {
  const user = await getSessionUser();
  if (!user || (user.role !== "provider" && user.role !== "admin")) return;

  getDb()
    .prepare("DELETE FROM opportunities WHERE id = ?")
    .run(opportunityId);

  revalidatePath("/");
  revalidatePath("/opportunities");
  revalidatePath("/dashboard");
  revalidatePath("/admin");
}

export async function toggleOpportunityVerifiedAction(
  opportunityId: string,
  nextVerified: boolean,
): Promise<void> {
  const user = await getSessionUser();
  if (!user || user.role !== "admin") return;

  getDb()
    .prepare("UPDATE opportunities SET verified = ? WHERE id = ?")
    .run(nextVerified ? 1 : 0, opportunityId);

  revalidatePath("/");
  revalidatePath("/opportunities");
  revalidatePath(`/opportunities/${opportunityId}`);
  revalidatePath("/admin");
}

export async function updateUserRoleAction(
  userId: string,
  role: "trainee" | "provider" | "admin",
): Promise<void> {
  const user = await getSessionUser();
  if (!user || user.role !== "admin") return;

  const allowed = ["trainee", "provider", "admin"];
  if (!allowed.includes(role)) return;

  getDb().prepare("UPDATE users SET role = ? WHERE id = ?").run(role, userId);
  revalidatePath("/admin");
}

export async function deleteUserAction(userId: string): Promise<void> {
  const user = await getSessionUser();
  if (!user || user.role !== "admin" || user.id === userId) return;

  getDb().prepare("DELETE FROM users WHERE id = ?").run(userId);
  revalidatePath("/admin");
}

export async function updateApplicationStatusAction(
  applicationId: string,
  status: ApplicationStatus,
): Promise<void> {
  const user = await getSessionUser();
  if (!user || (user.role !== "provider" && user.role !== "admin")) return;

  const allowed: ApplicationStatus[] = ["Submitted", "Under review", "Accepted"];
  if (!allowed.includes(status)) return;

  getDb()
    .prepare("UPDATE applications SET status = ? WHERE id = ?")
    .run(status, applicationId);

  revalidatePath("/dashboard");
  revalidatePath("/admin");
}

export async function addTrainingLogAction(
  _state: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await getSessionUser();
  if (!user) {
    return { error: "Sign in to log training hours." };
  }

  const task = String(formData.get("task") ?? "").trim();
  const hours = Math.max(1, Math.min(24, Number(formData.get("hours") ?? 0)));

  if (!task || !Number.isFinite(hours) || hours <= 0) {
    return { error: "Enter a task description and valid hours." };
  }

  getDb()
    .prepare(
      "INSERT INTO training_logs (id, user_id, day_label, task, hours, status, reviewed_by, created_at) VALUES (?, ?, ?, ?, ?, 'Pending', NULL, ?)",
    )
    .run(randomUUID(), user.id, formatDayLabel(), task, hours, new Date().toISOString());

  revalidatePath("/dashboard");
  return { success: true };
}

export async function reviewTrainingLogAction(
  logId: string,
  status: LogStatus,
): Promise<void> {
  const user = await getSessionUser();
  if (!user || (user.role !== "provider" && user.role !== "admin")) return;

  const allowed: LogStatus[] = ["Approved", "Rejected", "Pending"];
  if (!allowed.includes(status)) return;

  getDb()
    .prepare(
      "UPDATE training_logs SET status = ?, reviewed_by = ? WHERE id = ?",
    )
    .run(status, status === "Pending" ? null : user.name, logId);

  revalidatePath("/dashboard");
  revalidatePath("/admin");
}

export async function deleteTrainingLogAction(logId: string): Promise<void> {
  const user = await getSessionUser();
  if (!user) return;

  getDb()
    .prepare("DELETE FROM training_logs WHERE id = ? AND user_id = ?")
    .run(logId, user.id);

  revalidatePath("/dashboard");
}
