import type { PlatformSetting } from "@/core/platform-settings/platform-setting";

export type WeightSurchargeDraft = {
  baseAllowanceKg: string;
  ratePerAdditionalKg: string;
};

export type WeightSurcharge = {
  weightBaseAllowanceKg: number;
  weightRatePerAdditionalKg: number;
};

export type WeightSurchargeValidation =
  | { ok: true; surcharge: WeightSurcharge }
  | { ok: false; message: string };

export function toWeightSurchargeDraft(setting: PlatformSetting): WeightSurchargeDraft {
  return {
    baseAllowanceKg: String(setting.weightBaseAllowanceKg),
    ratePerAdditionalKg: String(setting.weightRatePerAdditionalKg),
  };
}

function parseAmount(value: string) {
  const isDecimalNumber = /^\d+(\.\d+)?$/.test(value.trim());
  return isDecimalNumber ? Number(value) : null;
}

export function validateWeightSurcharge(draft: WeightSurchargeDraft): WeightSurchargeValidation {
  const weightBaseAllowanceKg = parseAmount(draft.baseAllowanceKg);
  const weightRatePerAdditionalKg = parseAmount(draft.ratePerAdditionalKg);

  if (weightBaseAllowanceKg === null || weightRatePerAdditionalKg === null) {
    return { ok: false, message: "Enter a number of 0 or more in both fields." };
  }

  return { ok: true, surcharge: { weightBaseAllowanceKg, weightRatePerAdditionalKg } };
}
