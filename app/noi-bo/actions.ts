"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { NOIBO_COOKIE, isCorrectPassword, expectedSessionValue } from "@/lib/auth";

export async function loginAction(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  const from = String(formData.get("from") ?? "/noi-bo");

  if (!(await isCorrectPassword(password))) {
    redirect(`/noi-bo/dang-nhap?error=1&from=${encodeURIComponent(from)}`);
  }

  const store = await cookies();
  store.set(NOIBO_COOKIE, await expectedSessionValue(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  redirect(from);
}

export async function logoutAction() {
  const store = await cookies();
  store.delete(NOIBO_COOKIE);
  redirect("/noi-bo/dang-nhap");
}
