import { io } from "next/cache";
import { getDb } from "./db";
import type { Opportunity, Track } from "./mock-data";

export type DynamicOpportunity = Opportunity & {
  ownerId: string | null;
};

export type ApplicationStatus = "Submitted" | "Under review" | "Accepted";

export type ManagedUser = {
  id: string;
  name: string;
  email: string;
  role: "trainee" | "provider" | "admin";
  createdAt: string;
};

export async function listAllUsers(): Promise<ManagedUser[]> {
  await io();
  const rows = getDb()
    .prepare(
      "SELECT id, name, email, role, created_at AS createdAt FROM users ORDER BY created_at ASC",
    )
    .all() as unknown as Array<{
    id: string;
    name: string;
    email: string;
    role: string;
    createdAt: string;
  }>;
  return rows.map((row) => ({
    id: String(row.id),
    name: String(row.name),
    email: String(row.email),
    role:
      row.role === "admin"
        ? "admin"
        : row.role === "provider"
          ? "provider"
          : "trainee",
    createdAt: String(row.createdAt),
  }));
}

export type DynamicApplication = {
  id: string;
  userId: string;
  opportunityId: string;
  title: string;
  provider: string;
  city: string;
  status: ApplicationStatus;
  date: string;
};

export type LogStatus = "Pending" | "Approved" | "Rejected";

export type DynamicTrainingLog = {
  id: string;
  day: string;
  task: string;
  hours: number;
  status: LogStatus;
  reviewedBy: string | null;
};

export type ManagedTrainingLog = DynamicTrainingLog & {
  userId: string;
  traineeName: string;
  traineeEmail: string;
};

type OpportunityRow = {
  id: string;
  owner_id: string | null;
  title: string;
  provider: string;
  provider_type: Opportunity["providerType"];
  track: Track;
  specialty: string;
  city: string;
  seats: number;
  seats_taken: number;
  hours_per_week: number;
  total_hours: number;
  duration_weeks: number;
  schedule: string;
  verified: number;
  posted_ago: string;
  summary: string;
};

function mapOpportunity(row: OpportunityRow): DynamicOpportunity {
  return {
    id: String(row.id),
    ownerId: row.owner_id ? String(row.owner_id) : null,
    title: String(row.title),
    provider: String(row.provider),
    providerType: row.provider_type,
    track: row.track,
    specialty: String(row.specialty),
    city: String(row.city),
    seats: Number(row.seats),
    seatsTaken: Number(row.seats_taken),
    hoursPerWeek: Number(row.hours_per_week),
    totalHours: Number(row.total_hours),
    durationWeeks: Number(row.duration_weeks),
    schedule: String(row.schedule),
    verified: Number(row.verified) === 1,
    postedAgo: String(row.posted_ago),
    summary: String(row.summary),
  };
}

function mapApplication(row: DynamicApplication): DynamicApplication {
  return {
    id: String(row.id),
    userId: String(row.userId),
    opportunityId: String(row.opportunityId),
    title: String(row.title),
    provider: String(row.provider),
    city: String(row.city),
    status: row.status,
    date: String(row.date),
  };
}

export async function listOpportunities(): Promise<DynamicOpportunity[]> {
  await io();
  const rows = getDb()
    .prepare("SELECT * FROM opportunities ORDER BY created_at DESC, id ASC")
    .all() as unknown as OpportunityRow[];
  return rows.map(mapOpportunity);
}

export async function getOpportunityById(
  id: string,
): Promise<DynamicOpportunity | null> {
  await io();
  const row = getDb()
    .prepare("SELECT * FROM opportunities WHERE id = ?")
    .get(id) as unknown as OpportunityRow | undefined;
  return row ? mapOpportunity(row) : null;
}

export async function listUserApplications(
  userId: string,
): Promise<DynamicApplication[]> {
  await io();
  const rows = getDb()
    .prepare(
      `SELECT a.id AS id, a.user_id AS userId, a.opportunity_id AS opportunityId,
              o.title AS title, o.provider AS provider, o.city AS city,
              a.status AS status, a.applied_at AS date
         FROM applications a
         JOIN opportunities o ON o.id = a.opportunity_id
        WHERE a.user_id = ?
        ORDER BY a.rowid DESC`,
    )
    .all(userId) as unknown as DynamicApplication[];
  // Convert node:sqlite null-prototype rows into plain objects for RSC serialization.
  return rows.map(mapApplication);
}

export async function hasUserApplied(
  userId: string,
  opportunityId: string,
): Promise<boolean> {
  await io();
  const row = getDb()
    .prepare(
      "SELECT id FROM applications WHERE user_id = ? AND opportunity_id = ?",
    )
    .get(userId, opportunityId);
  return Boolean(row);
}

export async function listAllApplications(): Promise<
  Array<DynamicApplication & { applicantName: string; applicantEmail: string }>
> {
  await io();
  const rows = getDb()
    .prepare(
      `SELECT a.id AS id, a.user_id AS userId, a.opportunity_id AS opportunityId,
              o.title AS title, o.provider AS provider, o.city AS city,
              a.status AS status, a.applied_at AS date,
              u.name AS applicantName, u.email AS applicantEmail
         FROM applications a
         JOIN opportunities o ON o.id = a.opportunity_id
         JOIN users u ON u.id = a.user_id
        ORDER BY a.rowid DESC`,
    )
    .all() as unknown as Array<
    DynamicApplication & { applicantName: string; applicantEmail: string }
  >;
  return rows.map((row) => ({
    ...mapApplication(row),
    applicantName: String(row.applicantName),
    applicantEmail: String(row.applicantEmail),
  }));
}

function normalizeLogStatus(value: unknown): LogStatus {
  if (value === "Approved") return "Approved";
  if (value === "Rejected") return "Rejected";
  return "Pending";
}

export async function listUserTrainingLogs(
  userId: string,
): Promise<DynamicTrainingLog[]> {
  await io();
  const rows = getDb()
    .prepare(
      `SELECT id, day_label AS day, task, hours, status, reviewed_by AS reviewedBy
         FROM training_logs
        WHERE user_id = ?
        ORDER BY rowid DESC`,
    )
    .all(userId) as unknown as Array<{
    id: string;
    day: string;
    task: string;
    hours: number;
    status: string;
    reviewedBy: string | null;
  }>;
  return rows.map((row) => ({
    id: String(row.id),
    day: String(row.day),
    task: String(row.task),
    hours: Number(row.hours),
    status: normalizeLogStatus(row.status),
    reviewedBy: row.reviewedBy ? String(row.reviewedBy) : null,
  }));
}

export async function listAllTrainingLogs(): Promise<ManagedTrainingLog[]> {
  await io();
  const rows = getDb()
    .prepare(
      `SELECT l.id AS id, l.day_label AS day, l.task AS task, l.hours AS hours,
              l.status AS status, l.reviewed_by AS reviewedBy,
              l.user_id AS userId, u.name AS traineeName, u.email AS traineeEmail
         FROM training_logs l
         JOIN users u ON u.id = l.user_id
        ORDER BY CASE WHEN l.status = 'Pending' THEN 0 ELSE 1 END, l.rowid DESC`,
    )
    .all() as unknown as Array<{
    id: string;
    day: string;
    task: string;
    hours: number;
    status: string;
    reviewedBy: string | null;
    userId: string;
    traineeName: string;
    traineeEmail: string;
  }>;
  return rows.map((row) => ({
    id: String(row.id),
    day: String(row.day),
    task: String(row.task),
    hours: Number(row.hours),
    status: normalizeLogStatus(row.status),
    reviewedBy: row.reviewedBy ? String(row.reviewedBy) : null,
    userId: String(row.userId),
    traineeName: String(row.traineeName),
    traineeEmail: String(row.traineeEmail),
  }));
}
