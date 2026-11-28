"use client";

import { useRef, useState } from "react";
import {
  checkWeightRanges,
  toWeightRangeDrafts,
  type WeightPriceTier,
  type WeightRange,
  type WeightRangeDraft,
} from "@/core/pickup-stations/weight-pricing";
import { useSaveWeightPricing, useWeightPricing } from "@/features/pickup-stations/use-weight-pricing";

type WeightPricingEdits = {
  savedTiers: WeightPriceTier[];
  ranges: WeightRangeDraft[];
};

type SaveCallbacks = {
  onSuccess: () => void;
  onError: (error: Error) => void;
};

export function useWeightPricingForm(existingLocationId: string) {
  const pricing = useWeightPricing(existingLocationId);
  const savePricing = useSaveWeightPricing();
  const [edits, setEdits] = useState<WeightPricingEdits | null>(null);
  const [rangeProblem, setRangeProblem] = useState("");
  const addedRangeCount = useRef(0);

  const isNewLocation = existingLocationId === "";
  const loadedTiers = isNewLocation ? [] : pricing.data;
  const untouched = loadedTiers ? { savedTiers: loadedTiers, ranges: toWeightRangeDrafts(loadedTiers) } : null;
  const current = edits ?? untouched;
  const loadProblem = pricing.error ? `Weight pricing could not be loaded. ${pricing.error.message}` : "";
  const saveProblem = savePricing.error ? `Weight pricing was not saved. ${savePricing.error.message}` : "";

  function editRanges(change: (ranges: WeightRangeDraft[]) => WeightRangeDraft[]) {
    if (!current) return;
    setEdits({ ...current, ranges: change(current.ranges) });
    setRangeProblem("");
    savePricing.reset();
  }

  function addRange() {
    addedRangeCount.current += 1;
    const blankRange = { key: `new-${addedRangeCount.current}`, minKg: "", maxKg: "", price: "" };
    editRanges((ranges) => [...ranges, blankRange]);
  }

  function changeRange(key: string, changes: Partial<WeightRangeDraft>) {
    editRanges((ranges) => ranges.map((range) => (range.key === key ? { ...range, ...changes } : range)));
  }

  function removeRange(key: string) {
    editRanges((ranges) => ranges.filter((range) => range.key !== key));
  }

  function forgetRemovedTier(tierId: string) {
    setEdits((latest) =>
      latest && { ...latest, savedTiers: latest.savedTiers.filter((tier) => tier.id !== tierId) },
    );
  }

  function rememberSavedRange(rangeKey: string, savedTier: WeightPriceTier) {
    setEdits((latest) =>
      latest && {
        savedTiers: [...latest.savedTiers.filter((tier) => tier.id !== savedTier.id), savedTier],
        ranges: latest.ranges.map((range) =>
          range.key === rangeKey ? { ...range, tierId: savedTier.id } : range,
        ),
      },
    );
  }

  function checkEdits() {
    const check = checkWeightRanges(edits?.ranges ?? []);
    setRangeProblem(check.ok ? "" : check.message);
    return check;
  }

  function save(locationId: string, ranges: WeightRange[], callbacks: SaveCallbacks) {
    if (!edits) {
      callbacks.onSuccess();
      return;
    }
    savePricing.mutate(
      {
        locationId,
        savedTiers: edits.savedTiers,
        ranges,
        onTierRemoved: forgetRemovedTier,
        onRangeSaved: rememberSavedRange,
      },
      callbacks,
    );
  }

  return {
    ranges: current?.ranges ?? null,
    isLoading: pricing.isLoading,
    isSaving: savePricing.isPending,
    errorMessage: rangeProblem || loadProblem || saveProblem,
    addRange,
    changeRange,
    removeRange,
    checkEdits,
    save,
  };
}
