import "server-only";

import { createHash, createHmac, randomBytes } from "node:crypto";
import { cookies, headers } from "next/headers";

import { getDatabase } from "@/lib/db";

const SESSION_DURATION_MS = 8 * 60 * 60 * 1000;

export type AdminIdentity = {
  id: string;
  email: string;
  name: string;
  role: "ADMIN" | "EDITOR";
};

type AdminSessionRow = AdminIdentity & {
  expires_at: Date;
};

function cookieName() {
  return process.env.NODE_ENV === "production"
    ? "__Host-alaini_admin_session"
    : "alaini_admin_session";
}

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

function sessionSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("ADMIN_SESSION_SECRET must contain at least 32 characters.");
  }

  return secret;
}

function getClientIp(forwardedFor: string | null) {
  return forwardedFor?.split(",")[0]?.trim() || "unknown";
}

export function hashClientIp(ipAddress: string) {
  return createHmac("sha256", sessionSecret())
    .update(ipAddress)
    .digest("hex");
}

export async function requestFingerprint() {
  const requestHeaders = await headers();

  return {
    ipHash: hashClientIp(getClientIp(requestHeaders.get("x-forwarded-for"))),
    userAgent: requestHeaders.get("user-agent")?.slice(0, 500) ?? null,
  };
}

export async function createAdminSession(adminId: string) {
  const sql = getDatabase();
  const token = randomBytes(32).toString("base64url");
  const tokenHash = hashToken(token);
  const expiresAt = new Date(Date.now() + SESSION_DURATION_MS);
  const { ipHash, userAgent } = await requestFingerprint();

  await sql.begin(async (transaction) => {
    await transaction`
      delete from admin_sessions
      where expires_at <= now()
    `;

    await transaction`
      insert into admin_sessions (
        admin_id,
        token_hash,
        expires_at,
        ip_hash,
        user_agent
      )
      values (
        ${adminId}::uuid,
        ${tokenHash},
        ${expiresAt},
        ${ipHash},
        ${userAgent}
      )
    `;
  });

  const cookieStore = await cookies();
  cookieStore.set(cookieName(), token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    expires: expiresAt,
    priority: "high",
  });
}

export async function getCurrentAdmin(): Promise<AdminIdentity | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(cookieName())?.value;

  if (!token) return null;

  const sql = getDatabase();
  const tokenHash = hashToken(token);
  const rows = await sql<AdminSessionRow[]>`
    select
      admins.id,
      admins.email,
      admins.name,
      admins.role,
      admin_sessions.expires_at
    from admin_sessions
    inner join admins on admins.id = admin_sessions.admin_id
    where admin_sessions.token_hash = ${tokenHash}
      and admin_sessions.expires_at > now()
      and admins.active = true
    limit 1
  `;

  const admin = rows[0];

  if (!admin) {
    return null;
  }

  return {
    id: admin.id,
    email: admin.email,
    name: admin.name,
    role: admin.role,
  };
}

export async function destroyAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(cookieName())?.value;

  if (token) {
    const sql = getDatabase();
    await sql`
      delete from admin_sessions
      where token_hash = ${hashToken(token)}
    `;
  }

  cookieStore.delete(cookieName());
}
