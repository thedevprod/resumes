import { drizzle as drizzleD1 } from 'drizzle-orm/d1';
import * as schema from './schema';

export interface D1Database {
  prepare(query: string): any;
  dump(): Promise<ArrayBuffer>;
  batch<T = unknown>(statements: any[]): Promise<any[]>;
  exec<T = unknown>(query: string): Promise<any>;
}

export interface CloudflareEnv {
  DB?: D1Database;
  STORAGE_BUCKET?: any;
  BROWSER?: any;
  MY_BROWSER?: any;
  INTERNAL_SECRET?: string;
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
  JWT_SECRET?: string;
  NEXTAUTH_SECRET?: string;
}

let localDbInstance: any = null;

function getLocalSqliteDb() {
  if (localDbInstance) return localDbInstance;

  try {
    const Database = require('better-sqlite3');
    const path = require('path');
    const fs = require('fs');

    const dbDir = path.join(process.cwd(), '.wrangler', 'local-d1');
    if (!fs.existsSync(dbDir)) {
      fs.mkdirSync(dbDir, { recursive: true });
    }
    const dbPath = path.join(dbDir, 'dev-resume-db.sqlite');
    const sqlite = new Database(dbPath);

    sqlite.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        email TEXT NOT NULL UNIQUE,
        name TEXT,
        avatar_url TEXT,
        created_at INTEGER NOT NULL
      );

      CREATE TABLE IF NOT EXISTS resumes (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        title TEXT NOT NULL DEFAULT 'Untitled Resume',
        language TEXT NOT NULL DEFAULT 'en',
        template_id TEXT NOT NULL DEFAULT 'modern',
        content_json TEXT NOT NULL,
        customization_json TEXT NOT NULL,
        updated_at INTEGER NOT NULL,
        created_at INTEGER NOT NULL
      );

      CREATE TABLE IF NOT EXISTS plan_purchases (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        plan TEXT NOT NULL,
        provider_order_id TEXT NOT NULL,
        provider_capture_id TEXT NOT NULL,
        amount_cents INTEGER NOT NULL,
        currency TEXT NOT NULL DEFAULT 'USD',
        captured_at INTEGER NOT NULL,
        baseline_resume_ids_json TEXT NOT NULL DEFAULT '[]',
        status TEXT NOT NULL DEFAULT 'active',
        refund_amount_cents INTEGER,
        refund_reason TEXT,
        refund_requested_at INTEGER,
        refunded_at INTEGER,
        created_at INTEGER NOT NULL
      );

      CREATE TABLE IF NOT EXISTS resume_downloads (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        resume_id TEXT NOT NULL REFERENCES resumes(id) ON DELETE CASCADE,
        downloaded_at INTEGER NOT NULL
      );
    `);

    const { drizzle: drizzleSqlite } = require('drizzle-orm/better-sqlite3');
    localDbInstance = drizzleSqlite(sqlite, { schema });
    return localDbInstance;
  } catch (err) {
    console.warn('Local SQLite unavailable or edge environment without local filesystem:', err);
    throw err;
  }
}

/**
 * Returns a Drizzle database instance.
 * If running on Cloudflare Edge with D1 binding, uses drizzle(env.DB).
 * Otherwise falls back to local SQLite for Node.js development.
 */
export function getDb(env?: CloudflareEnv) {
  // 1. Direct env argument
  if (env?.DB) {
    return drizzleD1(env.DB, { schema });
  }

  // 2. OpenNext Cloudflare Context
  try {
    const { getCloudflareContext } = require('@opennextjs/cloudflare');
    const cf = getCloudflareContext();
    if (cf?.env?.DB) {
      return drizzleD1(cf.env.DB, { schema });
    }
  } catch {
    // Ignore when not in OpenNext runtime
  }

  // 3. Global worker environment
  const globalEnv = (globalThis as any).process?.env || (globalThis as any).__env;
  if (globalEnv?.DB) {
    return drizzleD1(globalEnv.DB, { schema });
  }

  // 4. Local Node.js development fallback
  return getLocalSqliteDb();
}
