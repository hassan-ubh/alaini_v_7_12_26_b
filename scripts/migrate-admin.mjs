import postgres from "postgres";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is missing from .env.local.");
}

const sql = postgres(databaseUrl, {
  max: 1,
  prepare: false,
});

try {
  await sql`create extension if not exists pgcrypto`;

  await sql`
    create table if not exists admins (
      id uuid primary key default gen_random_uuid(),
      email text not null unique,
      name text not null,
      password_hash text not null,
      role text not null default 'ADMIN'
        check (role in ('ADMIN', 'EDITOR')),
      active boolean not null default true,
      last_login_at timestamptz,
      created_at timestamptz not null default now(),
      updated_at timestamptz not null default now()
    )
  `;

  await sql`
    create table if not exists admin_sessions (
      id uuid primary key default gen_random_uuid(),
      admin_id uuid not null references admins(id) on delete cascade,
      token_hash char(64) not null unique,
      ip_hash char(64),
      user_agent varchar(500),
      expires_at timestamptz not null,
      created_at timestamptz not null default now()
    )
  `;

  await sql`
    create table if not exists admin_login_attempts (
      id bigint generated always as identity primary key,
      email text not null,
      ip_hash char(64) not null,
      created_at timestamptz not null default now()
    )
  `;

  await sql`
    create index if not exists admin_sessions_admin_id_idx
    on admin_sessions (admin_id)
  `;

  await sql`
    create index if not exists admin_sessions_expires_at_idx
    on admin_sessions (expires_at)
  `;

  await sql`
    create index if not exists admin_login_attempts_lookup_idx
    on admin_login_attempts (email, ip_hash, created_at desc)
  `;

  console.log("Admin database migration completed.");
} finally {
  await sql.end({ timeout: 5 });
}
