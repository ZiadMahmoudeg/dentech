import { createHash, randomBytes, randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { io } from "next/cache";
import { getDb } from "./db";
import { hashPassword, verifyPassword } from "./password";

export type Role = "trainee" | "provider" | "admin";

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: Role;
};

export const SESSION_COOKIE = "denttrain_session";

const SESSION_DAYS = 7;
const SESSION_MS = SESSION_DAYS * 24 * 60 * 60 * 1000;

export function normalizeRole(value: unknown): Role {
  if (value === "admin") return "admin";
  if (value === "provider") return "provider";
  return "trainee";
}

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export async function createSession(userId: string): Promise<void> {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = Date.now() + SESSION_MS;

  getDb().prepare(
    "INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)",
  ).run(hashToken(token), userId, expiresAt, new Date().toISOString());

  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: new Date(expiresAt),
  });
}

export async function destroyCurrentSession(): Promise<void> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;

  if (token) {
    getDb().prepare("DELETE FROM sessions WHERE token_hash = ?").run(hashToken(token));
  }

  store.delete(SESSION_COOKIE);
}

export async function getSessionUser(): Promise<SessionUser | null> {
  // Session checks are per-request state: keep the synchronous sqlite read
  // and Date.now() out of the prerendered shell (Next.js Cache Components).
  await io();

  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const row = getDb()
    .prepare(
      `SELECT users.id AS id, users.name AS name, users.email AS email, users.role AS role
         FROM sessions
         JOIN users ON users.id = sessions.user_id
        WHERE sessions.token_hash = ? AND sessions.expires_at > ?`,
    )
    .get(hashToken(token), Date.now()) as
    | { id: string; name: string; email: string; role: string }
    | undefined;

  if (!row) return null;

  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: normalizeRole(row.role),
  };
}

export type AuthResult = { error: string } | { userId: string };

export function registerUser(input: {
  name: string;
  email: string;
  password: string;
  role: Role;
}): AuthResult {
  const existing = getDb()
    .prepare("SELECT id FROM users WHERE email = ?")
    .get(input.email);

  if (existing) {
    return { error: "An account with that email already exists." };
  }

  const userId = randomUUID();
  getDb()
    .prepare(
      "INSERT INTO users (id, name, email, password_hash, role, created_at) VALUES (?, ?, ?, ?, ?, ?)",
    ).run(
    userId,
    input.name,
    input.email,
    hashPassword(input.password),
    input.role,
    new Date().toISOString(),
  );

  return { userId };
}

export function authenticateUser(email: string, password: string): AuthResult {
  const row = getDb()
    .prepare("SELECT id AS id, password_hash AS passwordHash FROM users WHERE email = ?")
    .get(email) as { id: string; passwordHash: string } | undefined;

  if (!row || !verifyPassword(password, row.passwordHash)) {
    return { error: "That email and password don't match our records." };
  }

  return { userId: row.id };
}
