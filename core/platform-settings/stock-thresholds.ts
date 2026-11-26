export type StockRange = {
  minInclusive: number;
  maxInclusive: number;
};

export type StockThresholds = {
  low: StockRange;
  medium: StockRange;
  high: StockRange;
  version: number;
};

export type StockThresholdsUpdateRequest = {
  low: StockRange;
  medium: StockRange;
};

export type StockRangeDraft = {
  min: string;
  max: string;
};

export type StockThresholdsDraft = {
  low: StockRangeDraft;
  medium: StockRangeDraft;
};

export type StockThresholdsValidation =
  | { ok: true; request: StockThresholdsUpdateRequest }
  | { ok: false; message: string };

export const emptyStockThresholdsDraft: StockThresholdsDraft = {
  low: { min: "", max: "" },
  medium: { min: "", max: "" },
};

export function toStockThresholdsDraft(thresholds: StockThresholds): StockThresholdsDraft {
  return {
    low: {
      min: String(thresholds.low.minInclusive),
      max: String(thresholds.low.maxInclusive),
    },
    medium: {
      min: String(thresholds.medium.minInclusive),
      max: String(thresholds.medium.maxInclusive),
    },
  };
}

function parseWholeNumber(value: string) {
  const trimmed = value.trim();
  const isWholeNumber = /^\d+$/.test(trimmed);
  if (!isWholeNumber) return null;
  return Number(trimmed);
}

function parseRange(draft: StockRangeDraft): StockRange | null {
  const minInclusive = parseWholeNumber(draft.min);
  const maxInclusive = parseWholeNumber(draft.max);
  if (minInclusive === null || maxInclusive === null) return null;
  return { minInclusive, maxInclusive };
}

export function validateStockThresholds(draft: StockThresholdsDraft): StockThresholdsValidation {
  const low = parseRange(draft.low);
  const medium = parseRange(draft.medium);

  if (!low || !medium) {
    return { ok: false, message: "Enter whole numbers of 0 or more for every range." };
  }

  if (low.minInclusive > low.maxInclusive) {
    return { ok: false, message: "Low stock: the first number must not be larger than the second." };
  }

  if (medium.minInclusive > medium.maxInclusive) {
    return { ok: false, message: "Medium stock: the first number must not be larger than the second." };
  }

  if (medium.minInclusive <= low.maxInclusive) {
    return { ok: false, message: "Medium stock must start above the end of low stock." };
  }

  return { ok: true, request: { low, medium } };
}
