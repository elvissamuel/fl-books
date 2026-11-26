"use client";

import type {
  StockThresholds,
  StockThresholdsUpdateRequest,
} from "@/core/platform-settings/stock-thresholds";
import { browserApi } from "@/infrastructure/http/browser-api";

const stockThresholdsPath = "/api/v1/platform-settings/private/stock-thresholds";

export async function getStockThresholds() {
  return browserApi<StockThresholds | null>(stockThresholdsPath, { allowEmptyData: true });
}

export async function updateStockThresholds(request: StockThresholdsUpdateRequest) {
  return browserApi<StockThresholds>(stockThresholdsPath, { method: "PUT", json: request });
}
