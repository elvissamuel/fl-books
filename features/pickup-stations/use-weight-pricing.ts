"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  planWeightPriceChanges,
  type WeightPrice,
  type WeightPriceTier,
  type WeightRange,
} from "@/core/pickup-stations/weight-pricing";
import { unwrapAction } from "@/features/auth/unwrap-action";
import { pickupStationKeys } from "@/features/pickup-stations/query-keys";
import {
  createWeightPrice,
  deleteWeightPrice,
  listWeightPrices,
  updateWeightPrice,
} from "@/infrastructure/pickup-stations/weight-pricing-actions";

export type SaveWeightPricing = {
  locationId: string;
  savedTiers: WeightPriceTier[];
  ranges: WeightRange[];
  onTierRemoved: (tierId: string) => void;
  onRangeSaved: (rangeKey: string, tier: WeightPriceTier) => void;
};

function toWeightPrice({ minWeightInKg, maxWeightInKg, price }: WeightRange): WeightPrice {
  return { minWeightInKg, maxWeightInKg, price };
}

async function saveChangesInOrder({
  locationId,
  savedTiers,
  ranges,
  onTierRemoved,
  onRangeSaved,
}: SaveWeightPricing) {
  const { removedTierIds, changedRanges, addedRanges } = planWeightPriceChanges(savedTiers, ranges);

  for (const tierId of removedTierIds) {
    await unwrapAction(await deleteWeightPrice(locationId, tierId));
    onTierRemoved(tierId);
  }
  for (const { tierId, range } of changedRanges) {
    const tier = await unwrapAction(await updateWeightPrice(locationId, tierId, toWeightPrice(range)));
    onRangeSaved(range.key, tier);
  }
  for (const range of addedRanges) {
    const tier = await unwrapAction(await createWeightPrice(locationId, toWeightPrice(range)));
    onRangeSaved(range.key, tier);
  }
}

export function useWeightPricing(locationId: string) {
  return useQuery({
    queryKey: pickupStationKeys.weightPricing(locationId),
    queryFn: async () => unwrapAction(await listWeightPrices(locationId)),
    enabled: locationId.length > 0,
  });
}

export function useSaveWeightPricing() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: saveChangesInOrder,
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: pickupStationKeys.all });
    },
  });
}
