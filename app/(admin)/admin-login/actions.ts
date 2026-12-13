"use server";

import { redirect } from "next/navigation";
import { z } from "zod";

import { hashPassword, verifyPassword } from "@/lib/auth/password";
import {
  createAdminSession,
  requestFingerprint,
} from "@/lib/auth/session";
import { getDatabase } from "@/lib/db";

const MAX_ATTEMPTS = 5;

const LoginSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  password: z.string().min(1).max(128),
});

type AdminRow = {
  id: string;
  password_hash: string;
  active: boolean;
};

type CountRow = {
  count: number;
};

export type LoginState = {
  error?: string;
};

export async function loginAdmin(
  _previousState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const parsed = LoginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: "Enter a valid email address and password." };
  }

  const { email, password } = parsed.data;
  const sql = getDatabase();
  const { ipHash } = await requestFingerprint();
  const attempts = await sql<CountRow[]>`
    select count(*)::int as count
    from admin_login_attempts
    where created_at > now() - interval '15 minutes'
      and (email = ${email} or ip_hash = ${ipHash})
  `;

  if ((attempts[0]?.count ?? 0) >= MAX_ATTEMPTS) {
    return {
      error: "Too many login attempts. Wait 15 minutes and try again.",
    };
  }

  const admins = await sql<AdminRow[]>`
    select id, password_hash, active
    from admins
    where email = ${email}
    limit 1
  `;

  const admin = admins[0];
  let passwordIsValid = false;

  if (admin?.active) {
    passwordIsValid = await verifyPassword(password, admin.password_hash);
  } else {
    // Perform an equivalent password operation to reduce account-discovery leaks.
    await hashPassword(password);
  }

  if (!admin?.active || !passwordIsValid) {
    await sql`
      insert into admin_login_attempts (email, ip_hash)
      values (${email}, ${ipHash})
    `;

    return { error: "The email or password is incorrect." };
  }

  await sql.begin(async (transaction) => {
    await transaction`
      delete from admin_login_attempts
      where email = ${email} or ip_hash = ${ipHash}
    `;

    await transaction`
      update admins
      set last_login_at = now(), updated_at = now()
      where id = ${admin.id}::uuid
    `;
  });

  await createAdminSession(admin.id);
  redirect("/admin");
}
