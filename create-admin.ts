import { loadEnvConfig } from "@next/env";
import { randomBytes, scrypt as nodeScrypt } from "node:crypto";
import postgres from "postgres";

loadEnvConfig(process.cwd());

async function main() {
  const email = "admin@alaini.local";
  const password = "1234";

  const salt = randomBytes(16);
  const N = 32768;
  const R = 8;
  const P = 1;
  const KEY_LENGTH = 64;

  const hash = await new Promise<Buffer>((resolve, reject) => {
    nodeScrypt(
      password,
      salt,
      KEY_LENGTH,
      { N, r: R, p: P, maxmem: 64 * 1024 * 1024 },
      (error, derivedKey) => {
        if (error) reject(error);
        else resolve(derivedKey);
      },
    );
  });

  const passwordHash = [
    "scrypt",
    N,
    R,
    P,
    salt.toString("base64url"),
    hash.toString("base64url"),
  ].join("$");

  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is missing.");
  }

  const sql = postgres(process.env.DATABASE_URL);

  try {
    await sql`
      INSERT INTO admins (email, password_hash, active)
      VALUES (${email}, ${passwordHash}, TRUE)
      ON CONFLICT (email)
      DO UPDATE SET
        password_hash = EXCLUDED.password_hash,
        active = TRUE,
        updated_at = NOW()
    `;

    console.log("Admin created/updated successfully.");
    console.log("Email:", email);
    console.log("Password:", password);
  } finally {
    await sql.end();
  }
}

main().catch((error) => {
  console.error("Admin setup failed:", error);
  process.exitCode = 1;
});