"use client";

import { useActionState, useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { completeAdminPasswordSetup } from "@/app/admin/login/actions";
import { AnimatedMessage } from "@/components/feedback/animated-message";
import { initialPasswordSetupState } from "@/core/auth/types";

const inputClass =
  "h-11 w-full rounded-lg border border-[#e4e7ec] pr-10 pl-10 text-[14px] text-[#1c1f24] outline-none placeholder:text-[#98a2b3] focus:border-brand";

function PasswordInput({
  id,
  label,
  placeholder,
  autoComplete,
  value,
  onChange,
  error,
}: {
  id: string;
  label: string;
  placeholder: string;
  autoComplete: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
}) {
  const [visible, setVisible] = useState(false);

  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-medium text-[#1c1f24]">{label}</span>
      <span className="relative block">
        <Lock className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#98a2b3]" />
        <input
          id={id}
          name={id}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          required
          placeholder={placeholder}
          className={inputClass}
          aria-invalid={error ? true : undefined}
        />
        <button
          type="button"
          aria-label={visible ? "Hide password" : "Show password"}
          onClick={() => setVisible((current) => !current)}
          className="absolute top-1/2 right-3 -translate-y-1/2 text-[#98a2b3]"
        >
          {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </span>
      <AnimatedMessage message={error} className="mt-1 block text-[13px] text-danger" />
    </label>
  );
}

export function InitialPasswordForm({ onBackToSignIn }: { onBackToSignIn: () => void }) {
  const [state, formAction, pending] = useActionState(completeAdminPasswordSetup, initialPasswordSetupState);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  return (
    <form action={formAction} className="px-7 py-7 sm:px-8 sm:py-8" noValidate>
      <h1 className="font-serif text-[22px] font-bold text-[#1c1f24]">Set Your Password</h1>
      <p className="mt-2 text-[13.5px] leading-6 text-[#667085]">
        You signed in with a temporary password. Choose a new password to finish signing in.
      </p>

      <div className="mt-5 space-y-4">
        <PasswordInput
          id="newPassword"
          label="New password"
          placeholder="At least 8 characters"
          autoComplete="new-password"
          value={newPassword}
          onChange={setNewPassword}
          error={state.fieldErrors.newPassword}
        />
        <PasswordInput
          id="confirmPassword"
          label="Confirm new password"
          placeholder="Re-enter your new password"
          autoComplete="new-password"
          value={confirmPassword}
          onChange={setConfirmPassword}
          error={state.fieldErrors.confirmPassword}
        />
      </div>

      <AnimatedMessage message={state.message} className="mt-3 text-[13px] text-danger" />

      <button
        type="submit"
        disabled={pending}
        aria-busy={pending}
        className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-lg bg-brand font-button text-[14px] font-medium text-white hover:bg-brand-hover disabled:opacity-70"
      >
        {pending ? "Saving..." : "Set Password"}
      </button>

      <button
        type="button"
        onClick={onBackToSignIn}
        className="mt-3 w-full text-center text-[13px] text-[#667085] hover:text-brand"
      >
        Back to sign in
      </button>
    </form>
  );
}
