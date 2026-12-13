import { randomBytes, scrypt as nodeScrypt } from "node:crypto";

import postgres from "postgres";

const KEY_LENGTH = 64;
const SCRYPT_N = 32768;
const SCRYPT_R = 8;
const SCRYPT_P = 1;
const MAX_MEMORY = 64 * 1024 * 1024;

function scrypt(password, salt) {
  return new Promise((resolve, reject) => {
    nodeScrypt(
      password,
      salt,
      KEY_LENGTH,
      {
        N: SCRYPT_N,
        r: SCRYPT_R,
        p: SCRYPT_P,
        maxmem: MAX_MEMORY,
      },
      (error, derivedKey) => {
        if (error) reject(error);
        else resolve(derivedKey);
      },
    );
  });
}

async function hashPassword(password) {
  const salt = randomBytes(16);
  const derivedKey = await scrypt(password, salt);

  return [
    "scrypt",
    SCRYPT_N,
    SCRYPT_R,
    SCRYPT_P,
    salt.toString("base64url"),
    derivedKey.toString("base64url"),
  ].join("$");
}

const databaseUrl = process.env.DATABASE_URL;
const email = process.env.INITIAL_ADMIN_EMAIL?.trim().toLowerCase();
const name = process.env.INITIAL_ADMIN_NAME?.trim() || "AlAini Administrator";
const password = process.env.INITIAL_ADMIN_PASSWORD;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is missing from .env.local.");
}

if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
  throw new Error("INITIAL_ADMIN_EMAIL must be a valid email address.");
}

if (!password || password.length < 14 || password.length > 128) {
  throw new Error(
    "INITIAL_ADMIN_PASSWORD must contain between 14 and 128 characters.",
  );
}

const sql = postgres(databaseUrl, {
  max: 1,
  prepare: false,
});

try {
  const passwordHash = await hashPassword(password);

  const inserted = await sql`
    insert into admins (email, name, password_hash, role, active)
    values (${email}, ${name}, ${passwordHash}, 'ADMIN', true)
    on conflict (email) do nothing
    returning id
  `;

  if (inserted.length === 0) {
    throw new Error(`An administrator with ${email} already exists. Use the authenticated password-change workflow instead of rerunning bootstrap.`);
  }

  console.log(`Administrator created: ${email}`);
  console.log(
    "Remove INITIAL_ADMIN_PASSWORD from .env.local and Vercel after this command.",
  );
} finally {
  await sql.end({ timeout: 5 });
}
