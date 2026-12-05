import { randomUUID } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { hashPassword } from "./password";

const dataDir = path.join(process.cwd(), ".data");
const dbFile = path.join(dataDir, "denttrain.db");

export const DEMO_EMAIL = "demo@denttrain.com";
export const DEMO_PASSWORD = "demo1234";

function openDatabase(): DatabaseSync {
  fs.mkdirSync(dataDir, { recursive: true });

  const database = new DatabaseSync(dbFile);
  database.exec(`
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

  const { count } = database
    .prepare("SELECT COUNT(*) AS count FROM users")
    .get() as { count: number };

  if (count === 0) {
    // Seeded so the project can be demoed without signing up first.
    database
      .prepare(
        "INSERT INTO users (id, name, email, password_hash, role, created_at) VALUES (?, ?, ?, ?, ?, ?)",
      )
      .run(
        randomUUID(),
        "Nour Ahmed",
        DEMO_EMAIL,
        hashPassword(DEMO_PASSWORD),
        "trainee",
        new Date().toISOString(),
      );
  }

  return database;
}

const globalForDb = globalThis as typeof globalThis & {
  denttrainDb?: DatabaseSync;
};

// Reused across dev reloads so the file isn't opened (and re-seeded) every time.
export const db = globalForDb.denttrainDb ?? openDatabase();
globalForDb.denttrainDb = db;
