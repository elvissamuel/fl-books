"use client";

import { Trash2 } from "lucide-react";
import { AnimatedMessage } from "@/components/feedback/animated-message";
import type { WeightRangeDraft } from "@/core/pickup-stations/weight-pricing";

const rowClass = "grid grid-cols-[36px_1fr_1fr_1.2fr_32px] items-center gap-2";

export function WeightPricingFields({
  ranges,
  loading,
  errorMessage,
  onAdd,
  onChange,
  onRemove,
}: {
  ranges: WeightRangeDraft[] | null;
  loading: boolean;
  errorMessage: string;
  onAdd: () => void;
  onChange: (key: string, changes: Partial<WeightRangeDraft>) => void;
  onRemove: (key: string) => void;
}) {
  return (
    <section className="space-y-3 pt-1">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h3 className="text-[15px] font-semibold text-neutral-950">Tiered Weight Pricing</h3>
          <p className="mt-0.5 text-xs text-neutral-400">
            Prices by order weight for this pickup location.
          </p>
        </div>
        {ranges ? (
          <button
            type="button"
            onClick={onAdd}
            className="shrink-0 text-[13px] font-medium text-[#3caf6e] hover:text-[#2f9a60]"
          >
            Add New Range
          </button>
        ) : null}
      </div>

      {loading ? <div className="h-[88px] animate-pulse rounded-xl bg-neutral-100" /> : null}

      {ranges ? (
        <div className="overflow-hidden rounded-xl border border-neutral-200">
          <div className={`${rowClass} bg-[#f6f6f6] px-3 py-2.5 text-[11px] font-medium text-neutral-500`}>
            <span>S/N</span>
            <span>Min kg</span>
            <span>Max kg</span>
            <span>Price (NGN)</span>
          </div>
          <div className="flex flex-col gap-2 px-3 py-3">
            {ranges.length === 0 ? (
              <p className="py-2 text-center text-sm text-neutral-500">No price ranges yet.</p>
            ) : null}
            {ranges.map((range, index) => (
              <div key={range.key} className={rowClass}>
                <span className="text-sm text-neutral-700">#{index + 1}</span>
                <AmountInput
                  label={`Minimum kg for range ${index + 1}`}
                  value={range.minKg}
                  onChange={(minKg) => onChange(range.key, { minKg })}
                />
                <AmountInput
                  label={`Maximum kg for range ${index + 1}`}
                  value={range.maxKg}
                  onChange={(maxKg) => onChange(range.key, { maxKg })}
                />
                <AmountInput
                  label={`Price for range ${index + 1}`}
                  value={range.price}
                  onChange={(price) => onChange(range.key, { price })}
                />
                <button
                  type="button"
                  aria-label={`Remove range ${index + 1}`}
                  onClick={() => onRemove(range.key)}
                  className="inline-flex size-8 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-50 hover:text-danger"
                >
                  <Trash2 className="size-4" strokeWidth={1.75} />
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <AnimatedMessage message={errorMessage} className="text-sm text-danger" />
    </section>
  );
}

function AmountInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <input
      aria-label={label}
      inputMode="decimal"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="h-9 w-full min-w-0 rounded-lg border border-neutral-200 bg-white px-2.5 text-[13px] text-neutral-800 outline-none focus:border-brand focus:ring-2 focus:ring-brand/15"
    />
  );
}
