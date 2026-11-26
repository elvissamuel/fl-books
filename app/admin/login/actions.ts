"use server";

import { redirect } from "next/navigation";
import { signInAdmin } from "@/core/auth/sign-in-admin";
import type { LoginFormState, PasswordSetupFormState } from "@/core/auth/types";
import { validateNewPassword } from "@/core/auth/validate-new-password";
import { adminAuthApi } from "@/infrastructure/auth/admin-auth-api";
import { cookieSessionStore } from "@/infrastructure/auth/cookie-session";
import { httpAdminAuthenticator } from "@/infrastructure/auth/http-admin-authenticator";
import { cookiePasswordSetupStore } from "@/infrastructure/auth/password-setup-cookie";
import { ApiError } from "@/infrastructure/http/api-client";

const signInDependencies = {
  authenticator: httpAdminAuthenticator,
  sessions: cookieSessionStore,
  passwordSetups: cookiePasswordSetupStore,
};

const setupExpiredMessage = "Your password setup has expired. Sign in again with your temporary password.";
const passwordSavedMessage = "Your password was updated. Sign in with your new password.";

export async function loginAdmin(
  _state: LoginFormState,
  formData: FormData,
): Promise<LoginFormState> {
  try {
    const result = await signInAdmin(
      {
        email: formData.get("email"),
        password: formData.get("password"),
      },
      signInDependencies,
    );

    if (result) {
      return result;
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to sign in right now.";
    console.error("[api] POST /api/v1/admin/public/login", message);
    return {
      fieldErrors: {},
      message,
    };
  }

  redirect("/admin");
}

async function savePasswordWithBackend(setupToken: string, newPassword: string): Promise<string | null> {
  try {
    const response = await adminAuthApi.completePasswordSetup({ setupToken, newPassword });
    return response.success ? null : response.message || "Could not update your password.";
  } catch (error) {
    if (error instanceof ApiError) return error.message;
    throw error;
  }
}

export async function completeAdminPasswordSetup(
  _state: PasswordSetupFormState,
  formData: FormData,
): Promise<PasswordSetupFormState> {
  const validated = validateNewPassword({
    newPassword: formData.get("newPassword"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!validated.ok) {
    return { fieldErrors: validated.fieldErrors };
  }

  const pendingSetup = await cookiePasswordSetupStore.read();
  if (!pendingSetup) {
    return { fieldErrors: {}, message: setupExpiredMessage, setupExpired: true };
  }

  const failure = await savePasswordWithBackend(pendingSetup.setupToken, validated.newPassword);

  if (failure) {
    return { fieldErrors: {}, message: failure };
  }

  await cookiePasswordSetupStore.clear();

  const signInFailure = await signInAdmin(
    { email: pendingSetup.email, password: validated.newPassword },
    signInDependencies,
  );

  if (signInFailure) {
    return { fieldErrors: {}, message: passwordSavedMessage, setupExpired: true };
  }

  redirect("/admin");
}
