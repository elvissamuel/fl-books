"use client";

import { useState, type FormEvent } from "react";
import { AnimatedMessage } from "@/components/feedback/animated-message";
import {
  toWeightSurchargeDraft,
  validateWeightSurcharge,
  type WeightSurchargeDraft,
} from "@/core/platform-settings/weight-surcharge";
import {
  usePrivatePlatformSetting,
  useUpdatePrivatePlatformSetting,
} from "@/features/platform-settings/use-private-platform-setting";

export function WeightSurchargePanel() {
  const setting = usePrivatePlatformSetting();
  const updateSetting = useUpdatePrivatePlatformSetting();
  const [editedDraft, setEditedDraft] = useState<WeightSurchargeDraft | null>(null);
  const [validationMessage, setValidationMessage] = useState("");
  const current = setting.data;
  const draft = current ? (editedDraft ?? toWeightSurchargeDraft(current)) : null;
  const savedMessage = updateSetting.isSuccess && !editedDraft ? "Weight surcharge saved." : "";

  function changeDraft(changes: Partial<WeightSurchargeDraft>) {
    if (!draft) return;
    setEditedDraft({ ...draft, ...changes });
    setValidationMessage("");
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!current || !draft) return;

    const validation = validateWeightSurcharge(draft);
    if (!validation.ok) {
      setValidationMessage(validation.message);
      return;
    }

    updateSetting.mutate(
      {
        ...validation.surcharge,
        includeTaxForOrderCheckOut: current.includeTaxForOrderCheckOut,
        version: current.version,
      },
      { onSuccess: () => setEditedDraft(null) },
    );
  }

  return (
    <section className="rounded-xl border border-neutral-200 px-4 py-4">
      <h2 className="text-[15px] font-semibold text-neutral-950">Package Weight Surcharge Rules</h2>
      <p className="mt-0.5 text-xs text-neutral-400">
        How book weight interacts with distance to calculate total shipping fee.
      </p>

      {setting.isLoading ? <div className="mt-4 h-[84px] animate-pulse rounded-xl bg-neutral-100" /> : null}

      {draft ? (
        <form onSubmit={save} noValidate className="mt-4 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <AmountField
              label="Base Weight Allowance (kg included free)"
              hint="Orders up to this weight incur no excess surcharge."
              value={draft.baseAllowanceKg}
              onChange={(baseAllowanceKg) => changeDraft({ baseAllowanceKg })}
            />
            <AmountField
              label="Rate Per Additional kg (NGN/kg)"
              hint="Added per kg beyond base allowance: (Weight – Base) x Rate."
              value={draft.ratePerAdditionalKg}
              onChange={(ratePerAdditionalKg) => changeDraft({ ratePerAdditionalKg })}
            />
          </div>
          <button
            type="submit"
            disabled={!editedDraft || updateSetting.isPending}
            className="h-10 rounded-lg bg-brand px-5 text-sm font-medium text-white transition-colors duration-300 ease-out hover:bg-brand-hover disabled:opacity-60"
          >
            {updateSetting.isPending ? "Saving…" : "Save weight surcharge"}
          </button>
        </form>
      ) : null}

      <AnimatedMessage message={setting.error?.message} className="mt-4 text-sm text-danger" />
      <AnimatedMessage message={validationMessage} className="mt-3 text-sm text-danger" />
      <AnimatedMessage message={updateSetting.error?.message} className="mt-3 text-sm text-danger" />
      <AnimatedMessage message={savedMessage} role="status" className="mt-3 text-sm text-brand" />
    </section>
  );
}

function AmountField({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-medium text-neutral-900">{label}</span>
      <input
        inputMode="decimal"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-10 w-full rounded-lg border border-neutral-200 bg-white px-3 text-sm text-neutral-800 outline-none focus:border-brand focus:ring-2 focus:ring-brand/15"
      />
      <span className="mt-1.5 block text-[11px] text-neutral-400">{hint}</span>
    </label>
  );
}
