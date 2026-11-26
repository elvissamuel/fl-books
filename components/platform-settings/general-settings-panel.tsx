"use client";

import { AnimatedMessage } from "@/components/feedback/animated-message";
import { SettingToggle } from "@/components/platform-settings/setting-toggle";
import {
  usePrivatePlatformSetting,
  useUpdatePrivatePlatformSetting,
} from "@/features/platform-settings/use-private-platform-setting";

export function GeneralSettingsPanel() {
  const setting = usePrivatePlatformSetting();
  const updateSetting = useUpdatePrivatePlatformSetting();
  const current = setting.data;
  const vatEnabled = current?.includeTaxForOrderCheckOut ?? false;
  const toggleDisabled = !current || updateSetting.isPending;

  function changeVat(includeTax: boolean) {
    if (!current) return;
    updateSetting.mutate({
      weightBaseAllowanceKg: current.weightBaseAllowanceKg,
      weightRatePerAdditionalKg: current.weightRatePerAdditionalKg,
      includeTaxForOrderCheckOut: includeTax,
      version: current.version,
    });
  }

  return (
    <div className="max-w-[640px] space-y-3">
      <div>
        <h2 className="text-sm font-semibold text-neutral-950">Checkout</h2>
        <p className="mt-0.5 text-xs text-neutral-500">Settings that change how customers are charged.</p>
      </div>

      {setting.isLoading ? <div className="h-[60px] animate-pulse rounded-xl bg-neutral-100" /> : null}

      {current ? (
        <SettingToggle
          title="Charge VAT at checkout"
          description={
            vatEnabled
              ? "VAT is added to every order total at checkout."
              : "VAT is not added to order totals at checkout."
          }
          checked={vatEnabled}
          onChange={changeVat}
          disabled={toggleDisabled}
        />
      ) : null}

      <AnimatedMessage message={setting.error?.message} className="text-sm text-danger" />
      <AnimatedMessage message={updateSetting.error?.message} className="text-sm text-danger" />
      <AnimatedMessage
        message={updateSetting.isSuccess ? (vatEnabled ? "VAT is now on." : "VAT is now off.") : ""}
        role="status"
        className="text-sm text-brand"
      />
    </div>
  );
}
