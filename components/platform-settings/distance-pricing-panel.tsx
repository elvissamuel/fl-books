"use client";

import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { WeightSurchargePanel } from "@/components/platform-settings/weight-surcharge-panel";
import { Button } from "@/components/ui/button";
import type { DistanceBand } from "@/core/distance-bands/private-api";
import { formatNaira } from "@/core/dashboard/format";

export function DistancePricingPanel({
  tiers,
  loading,
  onAdd,
  onEdit,
  onDelete,
}: {
  tiers: DistanceBand[];
  loading: boolean;
  onAdd: () => void;
  onEdit: (tier: DistanceBand) => void;
  onDelete: (tier: DistanceBand) => void;
}) {
  return (
    <div className="space-y-4">
      <section className="rounded-xl border border-neutral-200 px-4 py-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-neutral-950">
              Distance & Weight Freight Computation Engine
            </h2>
            <p className="mt-0.5 text-xs text-neutral-400">Choose how delivery pricing is structured.</p>
          </div>
          <Button type="button" onClick={onAdd} className="h-9 shrink-0 rounded-lg px-3 text-xs">
            <Plus className="size-3.5" />
            Add distance band
          </Button>
        </div>
        <div className="mt-4 space-y-2.5">
          {loading ? (
            <div role="status" className="flex justify-center py-10">
              <Loader2 className="size-8 animate-spin text-brand" aria-hidden />
              <span className="sr-only">Loading distance bands</span>
            </div>
          ) : null}
          {tiers.map((tier) => (
            <article
              key={tier.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-neutral-200 px-4 py-3"
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold text-neutral-950">{tier.label}</p>
                <p className="text-xs text-neutral-400">Transit: {tier.estimatedTransit}</p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <p className="text-sm font-semibold text-neutral-950">{formatNaira(tier.fee)}</p>
                <button
                  type="button"
                  aria-label={`Edit ${tier.label}`}
                  onClick={() => onEdit(tier)}
                  className="text-neutral-500"
                >
                  <Pencil className="size-3.5" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  aria-label={`Delete ${tier.label}`}
                  onClick={() => onDelete(tier)}
                  className="text-[#e35d6a]"
                >
                  <Trash2 className="size-3.5" strokeWidth={1.75} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <WeightSurchargePanel />
    </div>
  );
}
