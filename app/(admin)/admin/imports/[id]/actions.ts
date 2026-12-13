"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdmin } from "@/lib/auth/require-admin";
import { activateCatalogueImport, deleteReadyCatalogueImport } from "@/lib/catalogue/repository";

export async function applyImport(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!/^[0-9a-f-]{36}$/i.test(id)) throw new Error("Invalid import identifier.");
  await activateCatalogueImport(id);
  revalidatePath("/admin");
  revalidatePath("/admin/imports");
  revalidatePath("/en");
  revalidatePath("/ar");
  redirect(`/admin/imports/${id}?applied=1`);
}

export async function discardImport(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!/^[0-9a-f-]{36}$/i.test(id)) throw new Error("Invalid import identifier.");
  await deleteReadyCatalogueImport(id);
  revalidatePath("/admin/imports");
  redirect("/admin/imports");
}
