import { randomUUID } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { hashPassword } from "./password";

export const DEMO_EMAIL = "demo@denttrain.com";
export const DEMO_PASSWORD = "demo1234";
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
  `);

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

  // Ensure the quick admin account exists on both new and existing databases.
  const existingAdmin = database
    .prepare("SELECT id FROM users WHERE email = ?")
    .get(ADMIN_USERNAME);

  if (!existingAdmin) {
    insertSeedUser.run(
      randomUUID(),
      "Admin",
      ADMIN_USERNAME,
      hashPassword(ADMIN_PASSWORD),
      "provider",
      new Date().toISOString(),
    );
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
