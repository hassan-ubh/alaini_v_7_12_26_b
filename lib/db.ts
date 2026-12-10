import "server-only";

import postgres from "postgres";

type SqlClient = ReturnType<typeof postgres>;

const globalForDatabase = globalThis as typeof globalThis & {
  alainiSql?: SqlClient;
};

export function getDatabase(): SqlClient {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error(
      "DATABASE_URL is missing. Connect PostgreSQL and add it to .env.local.",
    );
  }

  if (!globalForDatabase.alainiSql) {
    globalForDatabase.alainiSql = postgres(databaseUrl, {
      max: 1,
      idle_timeout: 20,
      connect_timeout: 10,
      prepare: false,
    });
  }

  return globalForDatabase.alainiSql;
}
