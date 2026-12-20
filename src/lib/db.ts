import { randomUUID } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { hashPassword } from "./password";
import { opportunities as seedOpportunities } from "./mock-data";

export const DEMO_EMAIL = "demo@denttrain.com";
export const DEMO_PASSWORD = "demo1234";
export const DOCTOR_EMAIL = "doctor@dentech.com";
export const DOCTOR_PASSWORD = "doctor1234";
export const ADMIN_USERNAME = "admin";
export const ADMIN_PASSWORD = "admin";

function resolveDataDir(): string {
  const localDir = path.join(process.cwd(), ".data");
  try {
    fs.mkdirSync(localDir, { recursive: true });
    fs.accessSync(localDir, fs.constants.W_OK);
    return localDir;
  } catch {
    // Serverless hosts (e.g. Vercel) mount the project directory read-only;
    // fall back to the OS temp directory so the demo database can still run.
    const tmpDir = path.join(os.tmpdir(), "denttrain-data");
    fs.mkdirSync(tmpDir, { recursive: true });
    return tmpDir;
  }
}

function openDatabase(): DatabaseSync {
  const dataDir = resolveDataDir();
  const dbFile = path.join(dataDir, "denttrain.db");

  const database = new DatabaseSync(dbFile);
  database.exec(`
    PRAGMA busy_timeout = 5000;
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'trainee',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token_hash TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
      expires_at INTEGER NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS opportunities (
      id TEXT PRIMARY KEY,
      owner_id TEXT,
      title TEXT NOT NULL,
      provider TEXT NOT NULL,
      provider_type TEXT NOT NULL,
      track TEXT NOT NULL,
      specialty TEXT NOT NULL,
      city TEXT NOT NULL,
      seats INTEGER NOT NULL,
      seats_taken INTEGER NOT NULL DEFAULT 0,
      hours_per_week INTEGER NOT NULL,
      total_hours INTEGER NOT NULL,
      duration_weeks INTEGER NOT NULL,
      schedule TEXT NOT NULL,
      verified INTEGER NOT NULL DEFAULT 1,
      posted_ago TEXT NOT NULL,
      summary TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS applications (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
      opportunity_id TEXT NOT NULL REFERENCES opportunities (id) ON DELETE CASCADE,
      status TEXT NOT NULL DEFAULT 'Submitted',
      applied_at TEXT NOT NULL,
      UNIQUE (user_id, opportunity_id)
    );

    CREATE TABLE IF NOT EXISTS training_logs (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
      day_label TEXT NOT NULL,
      task TEXT NOT NULL,
      hours INTEGER NOT NULL,
      status TEXT NOT NULL DEFAULT 'Pending',
      reviewed_by TEXT,
      created_at TEXT NOT NULL
    );
  `);

  // Safe migration for existing databases created before review workflow.
  const logColumns = database
    .prepare("PRAGMA table_info(training_logs)")
    .all() as unknown as Array<{ name: string }>;
  const hasStatus = logColumns.some((col) => col.name === "status");
  const hasReviewedBy = logColumns.some((col) => col.name === "reviewed_by");
  if (!hasStatus) {
    database.exec(
      "ALTER TABLE training_logs ADD COLUMN status TEXT NOT NULL DEFAULT 'Pending'",
    );
    database.exec(
      "UPDATE training_logs SET status = 'Approved' WHERE id LIKE 'log-seed-%'",
    );
  }
  if (!hasReviewedBy) {
    database.exec("ALTER TABLE training_logs ADD COLUMN reviewed_by TEXT");
    database.exec(
      "UPDATE training_logs SET reviewed_by = 'Dr. Hind Hassan' WHERE id LIKE 'log-seed-%'",
    );
  }

  const insertSeedUser = database.prepare(
    "INSERT OR IGNORE INTO users (id, name, email, password_hash, role, created_at) VALUES (?, ?, ?, ?, ?, ?)",
  );

  const { count } = database
    .prepare("SELECT COUNT(*) AS count FROM users")
    .get() as { count: number };

  if (count === 0) {
    // Seeded so the project can be demoed without signing up first.
    insertSeedUser.run(
      randomUUID(),
      "Nour Ahmed",
      DEMO_EMAIL,
      hashPassword(DEMO_PASSWORD),
      "trainee",
      new Date().toISOString(),
    );
  }

  // Ensure the quick platform owner (super admin) account exists with role = 'admin'.
  const existingAdmin = database
    .prepare("SELECT id, role FROM users WHERE email = ?")
    .get(ADMIN_USERNAME) as { id: string; role: string } | undefined;

  if (!existingAdmin) {
    insertSeedUser.run(
      randomUUID(),
      "Platform Admin",
      ADMIN_USERNAME,
      hashPassword(ADMIN_PASSWORD),
      "admin",
      new Date().toISOString(),
    );
  } else if (existingAdmin.role !== "admin") {
    database
      .prepare("UPDATE users SET role = 'admin', name = 'Platform Admin' WHERE id = ?")
      .run(existingAdmin.id);
  }

  // Ensure a dedicated Doctor / Clinic Provider demo account exists.
  const existingDoctor = database
    .prepare("SELECT id FROM users WHERE email = ?")
    .get(DOCTOR_EMAIL);

  if (!existingDoctor) {
    insertSeedUser.run(
      randomUUID(),
      "Dr. Hind Hassan",
      DOCTOR_EMAIL,
      hashPassword(DOCTOR_PASSWORD),
      "provider",
      new Date().toISOString(),
    );
  }

  // Seed dynamic opportunities from mock-data once.
  const { oppCount } = database
    .prepare("SELECT COUNT(*) AS oppCount FROM opportunities")
    .get() as { oppCount: number };

  if (oppCount === 0) {
    const insertOpp = database.prepare(`
      INSERT OR IGNORE INTO opportunities (
        id, owner_id, title, provider, provider_type, track, specialty, city,
        seats, seats_taken, hours_per_week, total_hours, duration_weeks,
        schedule, verified, posted_ago, summary, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const now = new Date().toISOString();
    for (const opp of seedOpportunities) {
      insertOpp.run(
        opp.id,
        null,
        opp.title,
        opp.provider,
        opp.providerType,
        opp.track,
        opp.specialty,
        opp.city,
        opp.seats,
        opp.seatsTaken,
        opp.hoursPerWeek,
        opp.totalHours,
        opp.durationWeeks,
        opp.schedule,
        opp.verified ? 1 : 0,
        opp.postedAgo,
        opp.summary,
        now,
      );
    }
  }

  // Seed demo applications & training logs for the demo trainee once.
  const demoUser = database
    .prepare("SELECT id FROM users WHERE email = ?")
    .get(DEMO_EMAIL) as { id: string } | undefined;

  if (demoUser) {
    const { appCount } = database
      .prepare("SELECT COUNT(*) AS appCount FROM applications WHERE user_id = ?")
      .get(demoUser.id) as { appCount: number };

    if (appCount === 0) {
      const insertApp = database.prepare(
        "INSERT OR IGNORE INTO applications (id, user_id, opportunity_id, status, applied_at) VALUES (?, ?, ?, ?, ?)",
      );
      insertApp.run("app-seed-1", demoUser.id, "opp-1", "Accepted", "12 Feb 2026");
      insertApp.run("app-seed-2", demoUser.id, "opp-6", "Under review", "15 Feb 2026");
      insertApp.run("app-seed-3", demoUser.id, "opp-5", "Submitted", "17 Feb 2026");
    }

    const { logCount } = database
      .prepare("SELECT COUNT(*) AS logCount FROM training_logs WHERE user_id = ?")
      .get(demoUser.id) as { logCount: number };

    if (logCount === 0) {
      const insertLog = database.prepare(
        "INSERT OR IGNORE INTO training_logs (id, user_id, day_label, task, hours, status, reviewed_by, created_at) VALUES (?, ?, ?, ?, ?, 'Approved', 'Dr. Hind Hassan', ?)",
      );
      const now = new Date().toISOString();
      insertLog.run("log-seed-1", demoUser.id, "Mon 12 Feb", "Assisted restorations", 6, now);
      insertLog.run("log-seed-2", demoUser.id, "Wed 14 Feb", "Sterilization protocol", 4, now);
      insertLog.run("log-seed-3", demoUser.id, "Sat 17 Feb", "Chairside assist · extractions", 2, now);
    }
  }

  return database;
}

const globalForDb = globalThis as typeof globalThis & {
  denttrainDb?: DatabaseSync;
};

/**
 * Lazily opens and caches the SQLite database so importing this module during
 * `next build` page-data collection does not lock the database across workers.
 */
export function getDb(): DatabaseSync {
  if (!globalForDb.denttrainDb) {
    globalForDb.denttrainDb = openDatabase();
  }
  return globalForDb.denttrainDb;
}
