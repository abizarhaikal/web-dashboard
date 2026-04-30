"use server";

import { signIn, signOut } from "@/auth";
import { AuthError } from "next-auth";

export async function loginAdmin(prevState: any, formData: FormData) {
  try {
    await signIn("credentials", {
      ...Object.fromEntries(formData),
      redirectTo: "/admin/dashboard",
    });
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return { error: "Username atau password salah!" };
        default:
          return { error: "Ada masalah pada sistem." };
      }
    }
    throw error; // Wajib di-throw supaya redirect Next.js jalan
  }
}

export async function logoutAdmin() {
  await signOut({
    redirectTo: "/login",
  });
}
