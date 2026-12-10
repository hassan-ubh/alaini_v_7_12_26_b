// import postgres from "postgres";

// const databaseUrl = process.env.DATABASE_URL;
// if (!databaseUrl) throw new Error("DATABASE_URL is missing from .env.local.");

// const sql = postgres(databaseUrl, { max: 1, prepare: false });

// try {
//   await sql`create extension if not exists pgcrypto`;

//   await sql`
//     create table if not exists catalogue_imports (
//       id uuid primary key default gen_random_uuid(),
//       created_by uuid not null references admins(id),
//       file_name varchar(255) not null,
//       file_size integer not null check (file_size > 0),
//       status varchar(16) not null default 'READY'
//         check (status in ('READY', 'APPLIED', 'ARCHIVED')),
//       summary jsonb not null,
//       validation jsonb not null,
//       created_at timestamptz not null default now(),
//       applied_at timestamptz
//     )
//   `;

//   await sql`
//     create table if not exists catalogue_books (
//       id bigint generated always as identity primary key,
//       import_id uuid not null references catalogue_imports(id) on delete cascade,
//       source_id text not null,
//       publisher text not null,
//       publisher_from_column text not null default '',
//       sheet text not null,
//       excel_row integer not null,
//       isbn text not null default '',
//       isbn_status varchar(24) not null,
//       language_mode text not null default '',
//       language text not null default '',
//       title_original text not null default '',
//       title_english text not null default '',
//       formats text[] not null default '{}',
//       page_count integer,
//       word_count integer,
//       author text not null default '',
//       content_type text not null default '',
//       category text not null default '',
//       domain text not null default '',
//       publication_year integer,
//       book_date text not null default '',
//       tier text not null default '',
//       comments text not null default '',
//       unique (import_id, source_id)
//     )
//   `;

//   await sql`
//     create table if not exists catalogue_settings (
//       id smallint primary key check (id = 1),
//       current_import_id uuid references catalogue_imports(id),
//       updated_at timestamptz not null default now()
//     )
//   `;

//   await sql`insert into catalogue_settings (id) values (1) on conflict (id) do nothing`;
//   await sql`create index if not exists catalogue_books_import_id_idx on catalogue_books (import_id)`;
//   await sql`create index if not exists catalogue_books_isbn_idx on catalogue_books (isbn)`;
//   await sql`create index if not exists catalogue_books_publisher_idx on catalogue_books (publisher)`;
//   await sql`create index if not exists catalogue_imports_created_at_idx on catalogue_imports (created_at desc)`;

//   console.log("Catalogue database migration completed.");
// } finally {
//   await sql.end({ timeout: 5 });
// }

import postgres from "postgres";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) throw new Error("DATABASE_URL is missing from .env.local.");

const sql = postgres(databaseUrl, { max: 1, prepare: false });

try {
  await sql`create extension if not exists pgcrypto`;

  await sql`
    create table if not exists catalogue_imports (
      id uuid primary key default gen_random_uuid(),
      created_by uuid not null references admins(id),
      file_name varchar(255) not null,
      file_size integer not null check (file_size > 0),
      status varchar(16) not null default 'READY'
        check (status in ('READY', 'APPLIED', 'ARCHIVED')),
      summary jsonb not null,
      validation jsonb not null,
      created_at timestamptz not null default now(),
      applied_at timestamptz
    )
  `;

  await sql`
    create table if not exists catalogue_books (
      id bigint generated always as identity primary key,
      import_id uuid not null references catalogue_imports(id) on delete cascade,
      source_id text not null,
      publisher text not null,
      publisher_from_column text not null default '',
      sheet text not null,
      excel_row integer not null,
      isbn text not null default '',
      isbn_status varchar(24) not null,
      language_mode text not null default '',
      language text not null default '',
      title_original text not null default '',
      title_english text not null default '',
      formats text[] not null default '{}',
      page_count integer,
      word_count integer,
      author text not null default '',
      content_type text not null default '',
      category text not null default '',
      domain text not null default '',
      domain_arabic text not null default '',
      source_fields jsonb not null default '{}'::jsonb,
      publication_year integer,
      book_date text not null default '',
      tier text not null default '',
      comments text not null default '',
      unique (import_id, source_id)
    )
  `;

  await sql`
    create table if not exists catalogue_settings (
      id smallint primary key check (id = 1),
      current_import_id uuid references catalogue_imports(id),
      updated_at timestamptz not null default now()
    )
  `;

  // Upgrade databases created by an earlier version of the catalogue importer.
  // CREATE TABLE IF NOT EXISTS above does not add columns to an existing table.
  await sql`alter table catalogue_books add column if not exists domain_arabic text not null default ''`;
  await sql`alter table catalogue_books add column if not exists source_fields jsonb not null default '{}'::jsonb`;

  await sql`insert into catalogue_settings (id) values (1) on conflict (id) do nothing`;
  await sql`create index if not exists catalogue_books_import_id_idx on catalogue_books (import_id)`;
  await sql`create index if not exists catalogue_books_isbn_idx on catalogue_books (isbn)`;
  await sql`create index if not exists catalogue_books_publisher_idx on catalogue_books (publisher)`;
  await sql`create index if not exists catalogue_imports_created_at_idx on catalogue_imports (created_at desc)`;

  console.log("Catalogue database migration completed.");
} finally {
  await sql.end({ timeout: 5 });
}
