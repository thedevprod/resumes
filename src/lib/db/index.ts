import { drizzle as drizzleD1 } from 'drizzle-orm/d1';
import { drizzle as drizzleSqlite } from 'drizzle-orm/better-sqlite3';
import Database from 'better-sqlite3';
import * as schema from './schema';
import path from 'path';
import fs from 'fs';

// D1 Database interface representation
export interface D1Database {
  prepare(query: string): any;
  dump(): Promise<ArrayBuffer>;
  batch<T = unknown>(statements: any[]): Promise<any[]>;
  exec<T = unknown>(query: string): Promise<any>;
}

export interface CloudflareEnv {
  DB?: D1Database;
  STORAGE_BUCKET?: any; // Cloudflare R2 Bucket
  BROWSER?: any; // Cloudflare Browser Rendering Puppeteer binding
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

  // Use a local database file in .wrangler or local state
  const dbDir = path.join(process.cwd(), '.wrangler', 'local-d1');
  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }
  const dbPath = path.join(dbDir, 'dev-resume-db.sqlite');
  const sqlite = new Database(dbPath);

  // Initialize tables if they don't exist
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
  `);

  localDbInstance = drizzleSqlite(sqlite, { schema });
  return localDbInstance;
}

/**
 * Returns a Drizzle database instance.
 * If running on Cloudflare Edge with a D1 binding, uses drizzle(env.DB).
 * Otherwise falls back to local SQLite for Next.js development.
 */
export function getDb(env?: CloudflareEnv) {
  if (env && env.DB) {
    return drizzleD1(env.DB, { schema });
  }

  // Also check global process / worker context if available
  const globalEnv = (globalThis as any).process?.env || (globalThis as any).__env;
  if (globalEnv?.DB) {
    return drizzleD1(globalEnv.DB, { schema });
  }

  return getLocalSqliteDb();
}

