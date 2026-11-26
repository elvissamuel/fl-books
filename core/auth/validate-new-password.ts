import type { PasswordSetupFieldErrors } from "@/core/auth/types";

const minimumPasswordLength = 8;
const maximumPasswordLength = 72;

export type NewPasswordValidation =
  | { ok: true; newPassword: string }
  | { ok: false; fieldErrors: PasswordSetupFieldErrors };

export function validateNewPassword(input: {
  newPassword: unknown;
  confirmPassword: unknown;
}): NewPasswordValidation {
  const newPassword = typeof input.newPassword === "string" ? input.newPassword : "";
  const confirmPassword = typeof input.confirmPassword === "string" ? input.confirmPassword : "";
  const fieldErrors: PasswordSetupFieldErrors = {};

  if (!newPassword) {
    fieldErrors.newPassword = "Enter a new password.";
  } else if (newPassword.length < minimumPasswordLength) {
    fieldErrors.newPassword = `Use at least ${minimumPasswordLength} characters.`;
  } else if (newPassword.length > maximumPasswordLength) {
    fieldErrors.newPassword = `Use at most ${maximumPasswordLength} characters.`;
  }

  if (!confirmPassword) {
    fieldErrors.confirmPassword = "Confirm your new password.";
  } else if (confirmPassword !== newPassword) {
    fieldErrors.confirmPassword = "Passwords do not match.";
  }

  if (fieldErrors.newPassword || fieldErrors.confirmPassword) {
    return { ok: false, fieldErrors };
  }

  return { ok: true, newPassword };
}
