"use client";

import type { WeightPrice, WeightPriceTier } from "@/core/pickup-stations/weight-pricing";
import { browserApi } from "@/infrastructure/http/browser-api";

const byLocation = (locationId: string) =>
  `/api/v1/weight-pricing/private/${encodeURIComponent(locationId)}`;
const byTier = (locationId: string, tierId: string) =>
  `${byLocation(locationId)}/${encodeURIComponent(tierId)}`;

export async function listWeightPrices(locationId: string) {
  return browserApi<WeightPriceTier[]>(byLocation(locationId));
}

export async function createWeightPrice(locationId: string, weightPrice: WeightPrice) {
  return browserApi<WeightPriceTier>(byLocation(locationId), { method: "POST", json: weightPrice });
}

export async function updateWeightPrice(locationId: string, tierId: string, weightPrice: WeightPrice) {
  return browserApi<WeightPriceTier>(byTier(locationId, tierId), { method: "PATCH", json: weightPrice });
}

export async function deleteWeightPrice(locationId: string, tierId: string) {
  return browserApi<null>(byTier(locationId, tierId), { method: "DELETE", allowEmptyData: true });
}
