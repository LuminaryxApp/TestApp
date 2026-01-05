import * as Crypto from "expo-crypto";
import * as SQLite from "expo-sqlite";

export type DbUser = {
  id: number;
  email: string;
  created_at_ms: number;
};

type UserRow = DbUser & {
  salt: string;
  password_hash: string;
};

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;
let inited = false;

function getDb() {
  if (!dbPromise) dbPromise = SQLite.openDatabaseAsync("auth.db");
  return dbPromise;
}

function makeSalt() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

async function hashPassword(password: string, salt: string) {
  return Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    `${password}:${salt}`
  );
}

export async function initAuthDb() {
  if (inited) return;
  const db = await getDb();

  await db.execAsync(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS meta (
      key TEXT PRIMARY KEY NOT NULL,
      value TEXT NOT NULL
    );

    -- New installs get full schema. Old installs keep old schema until we migrate below.
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      salt TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      created_at_ms INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS login_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      ts_ms INTEGER NOT NULL,
      FOREIGN KEY(user_id) REFERENCES users(id)
    );
  `);

  // ✅ MIGRATE old "users" table that may not have salt/password_hash yet
  const cols = await db.getAllAsync<{ name: string }>(`PRAGMA table_info(users)`);
  const hasSalt = cols.some((c) => c.name === "salt");
  const hasHash = cols.some((c) => c.name === "password_hash");

  if (!hasSalt) {
    await db.execAsync(`ALTER TABLE users ADD COLUMN salt TEXT`);
  }
  if (!hasHash) {
    await db.execAsync(`ALTER TABLE users ADD COLUMN password_hash TEXT`);
  }

  // Backfill existing rows so selects don't break (old users won't be loggable)
  await db.execAsync(`
    UPDATE users
    SET salt = COALESCE(salt, 'legacy'),
        password_hash = COALESCE(password_hash, 'legacy')
  `);

  inited = true;
}

export async function listUsers(): Promise<DbUser[]> {
  await initAuthDb();
  const db = await getDb();
  return (
    (await db.getAllAsync<DbUser>(
      `SELECT id, email, created_at_ms FROM users ORDER BY created_at_ms DESC`
    )) ?? []
  );
}

export async function getCurrentUserId(): Promise<number | null> {
  await initAuthDb();
  const db = await getDb();
  const row = await db.getFirstAsync<{ value: string }>(
    `SELECT value FROM meta WHERE key = ? LIMIT 1`,
    ["current_user_id"]
  );
  if (!row?.value) return null;
  const n = Number(row.value);
  return Number.isFinite(n) ? n : null;
}

export async function setCurrentUserId(id: number | null) {
  await initAuthDb();
  const db = await getDb();

  if (id == null) {
    await db.runAsync(`DELETE FROM meta WHERE key = ?`, ["current_user_id"]);
    return;
  }

  await db.runAsync(`INSERT OR REPLACE INTO meta (key, value) VALUES (?, ?)`, [
    "current_user_id",
    String(id),
  ]);
}

export async function getCurrentUser(): Promise<DbUser | null> {
  await initAuthDb();
  const db = await getDb();
  const id = await getCurrentUserId();
  if (!id) return null;

  const row = await db.getFirstAsync<DbUser>(
    `SELECT id, email, created_at_ms FROM users WHERE id = ? LIMIT 1`,
    [id]
  );

  return row ?? null;
}

export async function logout() {
  await setCurrentUserId(null);
}

export async function register(email: string, password: string): Promise<DbUser> {
  await initAuthDb();
  const db = await getDb();

  const e = email.trim().toLowerCase();
  if (!e.includes("@")) throw new Error("Enter a valid email");
  if (password.length < 6) throw new Error("Password must be at least 6 characters");

  const exists = await db.getFirstAsync<{ id: number }>(
    `SELECT id FROM users WHERE email = ? LIMIT 1`,
    [e]
  );
  if (exists?.id) throw new Error("Email already registered");

  const salt = makeSalt();
  const password_hash = await hashPassword(password, salt);
  const now = Date.now();

  await db.runAsync(
    `INSERT INTO users (email, salt, password_hash, created_at_ms) VALUES (?, ?, ?, ?)`,
    [e, salt, password_hash, now]
  );

  const u = await db.getFirstAsync<DbUser>(
    `SELECT id, email, created_at_ms FROM users WHERE email = ? LIMIT 1`,
    [e]
  );
  if (!u) throw new Error("Failed to create user");

  await db.runAsync(`INSERT INTO login_events (user_id, ts_ms) VALUES (?, ?)`, [
    u.id,
    now,
  ]);

  await setCurrentUserId(u.id);
  return u;
}

export async function login(email: string, password: string): Promise<DbUser> {
  await initAuthDb();
  const db = await getDb();

  const e = email.trim().toLowerCase();
  if (!e.includes("@")) throw new Error("Enter a valid email");
  if (!password) throw new Error("Enter your password");

  const u = await db.getFirstAsync<UserRow>(
    `SELECT id, email, created_at_ms, salt, password_hash
     FROM users WHERE email = ? LIMIT 1`,
    [e]
  );
  if (!u) throw new Error("Invalid email or password");

  const attempt = await hashPassword(password, u.salt);
  if (attempt !== u.password_hash) throw new Error("Invalid email or password");

  await db.runAsync(`INSERT INTO login_events (user_id, ts_ms) VALUES (?, ?)`, [
    u.id,
    Date.now(),
  ]);

  await setCurrentUserId(u.id);
  return { id: u.id, email: u.email, created_at_ms: u.created_at_ms };
}
