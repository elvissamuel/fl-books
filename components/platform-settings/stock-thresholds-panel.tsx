"use client";

import { useState } from "react";
import { AnimatedMessage } from "@/components/feedback/animated-message";
import {
  emptyStockThresholdsDraft,
  toStockThresholdsDraft,
  validateStockThresholds,
  type StockRangeDraft,
  type StockThresholdsDraft,
} from "@/core/platform-settings/stock-thresholds";
import {
  useStockThresholds,
  useUpdateStockThresholds,
} from "@/features/platform-settings/use-stock-thresholds";

type RangeName = keyof StockThresholdsDraft;

export function StockThresholdsPanel() {
  const thresholds = useStockThresholds();
  const updateThresholds = useUpdateStockThresholds();
  const [editedDraft, setEditedDraft] = useState<StockThresholdsDraft | null>(null);
  const [validationMessage, setValidationMessage] = useState("");
  const [savedMessage, setSavedMessage] = useState("");

  const thresholdsLoaded = !thresholds.isLoading && !thresholds.error;
  const savedDraft = thresholds.data ? toStockThresholdsDraft(thresholds.data) : emptyStockThresholdsDraft;
  const draft = thresholdsLoaded ? (editedDraft ?? savedDraft) : null;
  const rangesNotSetYet = thresholdsLoaded && !thresholds.data;
  const highStartsAt = thresholds.data?.high.minInclusive;

  function changeRange(name: RangeName, next: StockRangeDraft) {
    if (!draft) return;
    setEditedDraft({ ...draft, [name]: next });
    setValidationMessage("");
    setSavedMessage("");
  }

  function save() {
    if (!draft) return;
    const validation = validateStockThresholds(draft);
    if (!validation.ok) {
      setValidationMessage(validation.message);
      return;
    }
    updateThresholds.mutate(validation.request, {
      onSuccess: () => {
        setEditedDraft(null);
        setSavedMessage("Stock levels saved.");
      },
    });
  }

  return (
    <div className="max-w-[640px] space-y-4">
      <div>
        <h2 className="text-sm font-semibold text-neutral-950">Stock levels</h2>
        <p className="mt-0.5 text-xs text-neutral-500">
          Set how many copies count as low and medium stock. Books with 0 copies are out of stock, and
          anything above medium is high stock.
        </p>
      </div>

      {thresholds.isLoading ? <div className="h-[120px] animate-pulse rounded-xl bg-neutral-100" /> : null}

      {rangesNotSetYet ? (
        <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
          Stock levels have not been set yet. Save them here so the Low stock and Out of stock filters on
          the Books page can work.
        </p>
      ) : null}

      {draft ? (
        <div className="space-y-3">
          <RangeRow
            name="low"
            title="Low stock"
            range={draft.low}
            onChange={(next) => changeRange("low", next)}
          />
          <RangeRow
            name="medium"
            title="Medium stock"
            range={draft.medium}
            onChange={(next) => changeRange("medium", next)}
          />
          {highStartsAt !== undefined ? (
            <p className="text-xs text-neutral-500">
              High stock currently starts at {highStartsAt.toLocaleString("en-US")} copies.
            </p>
          ) : null}
          <button
            type="button"
            onClick={save}
            disabled={updateThresholds.isPending}
            className="h-10 rounded-lg bg-brand px-5 text-sm font-medium text-white transition-colors duration-300 ease-out hover:bg-brand-hover disabled:opacity-60"
          >
            {updateThresholds.isPending ? "Saving…" : "Save stock levels"}
          </button>
        </div>
      ) : null}

      <AnimatedMessage message={thresholds.error?.message} className="text-sm text-danger" />
      <AnimatedMessage message={validationMessage} className="text-sm text-danger" />
      <AnimatedMessage message={updateThresholds.error?.message} className="text-sm text-danger" />
      <AnimatedMessage message={savedMessage} role="status" className="text-sm text-brand" />
    </div>
  );
}

function RangeRow({
  name,
  title,
  range,
  onChange,
}: {
  name: RangeName;
  title: string;
  range: StockRangeDraft;
  onChange: (next: StockRangeDraft) => void;
}) {
  return (
    <fieldset className="rounded-xl border border-neutral-200 bg-white px-4 py-3">
      <legend className="px-1 text-xs font-medium text-neutral-700">{title}</legend>
      <div className="flex flex-wrap items-center gap-2 text-sm text-neutral-600">
        <label className="sr-only" htmlFor={`${name}-stock-min`}>
          {title} from
        </label>
        <input
          id={`${name}-stock-min`}
          inputMode="numeric"
          value={range.min}
          onChange={(event) => onChange({ ...range, min: event.target.value })}
          placeholder="From"
          className="h-10 w-28 rounded-lg border border-neutral-200 bg-white px-3 text-sm text-neutral-800 outline-none focus:border-brand"
        />
        <span>to</span>
        <label className="sr-only" htmlFor={`${name}-stock-max`}>
          {title} to
        </label>
        <input
          id={`${name}-stock-max`}
          inputMode="numeric"
          value={range.max}
          onChange={(event) => onChange({ ...range, max: event.target.value })}
          placeholder="To"
          className="h-10 w-28 rounded-lg border border-neutral-200 bg-white px-3 text-sm text-neutral-800 outline-none focus:border-brand"
        />
        <span>copies</span>
      </div>
    </fieldset>
  );
}
