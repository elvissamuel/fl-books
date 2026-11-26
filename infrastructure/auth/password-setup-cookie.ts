import "server-only";

import { cookies } from "next/headers";
import type { AdminPasswordSetupStore } from "@/core/auth/admin-password-setup-store";
import type { PendingPasswordSetup } from "@/core/auth/types";

const PASSWORD_SETUP_COOKIE = "admin_password_setup";
const setupLifetimeSeconds = 15 * 60;

function setupCookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
    path: "/admin",
    maxAge,
  };
}

function parsePendingSetup(value: string | undefined): PendingPasswordSetup | null {
  if (!value) return null;

  try {
    const parsed = JSON.parse(value) as Partial<PendingPasswordSetup>;
    const hasEmail = typeof parsed.email === "string" && parsed.email.length > 0;
    const hasToken = typeof parsed.setupToken === "string" && parsed.setupToken.length > 0;
    if (!hasEmail || !hasToken) return null;
    return { email: parsed.email as string, setupToken: parsed.setupToken as string };
  } catch {
    return null;
  }
}

export const cookiePasswordSetupStore: AdminPasswordSetupStore = {
  async save(setup) {
    const cookieStore = await cookies();
    cookieStore.set(PASSWORD_SETUP_COOKIE, JSON.stringify(setup), setupCookieOptions(setupLifetimeSeconds));
  },

  async read() {
    const cookieStore = await cookies();
    return parsePendingSetup(cookieStore.get(PASSWORD_SETUP_COOKIE)?.value);
  },

  async clear() {
    const cookieStore = await cookies();
    cookieStore.set(PASSWORD_SETUP_COOKIE, "", setupCookieOptions(0));
  },
};
