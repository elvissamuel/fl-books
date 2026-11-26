import type { BookStockLevel } from "@/core/books/private-api";

export type StockOrder = "ASC" | "DESC";

export type StockFilter = {
  level?: BookStockLevel;
  minStock?: number;
  maxStock?: number;
  order: StockOrder;
};

export type StockFilterDraft = {
  level?: BookStockLevel;
  minStock: string;
  maxStock: string;
  order: StockOrder;
};

export type StockFilterValidation =
  | { ok: true; filter: StockFilter }
  | { ok: false; message: string };

const largestStockCount = 2147483647;

export const stockLevelLabels: Record<BookStockLevel, string> = {
  OUT_OF_STOCK: "Out of stock",
  LOW: "Low",
  MEDIUM: "Medium",
  HIGH: "High",
};

export function toStockFilterDraft(filter: StockFilter | null): StockFilterDraft {
  return {
    level: filter?.level,
    minStock: filter?.minStock?.toString() ?? "",
    maxStock: filter?.maxStock?.toString() ?? "",
    order: filter?.order ?? "ASC",
  };
}

function isBlankOrStockCount(value: string) {
  if (value === "") return true;
  const isWholeNumber = /^\d+$/.test(value);
  return isWholeNumber && Number(value) <= largestStockCount;
}

function toStockCount(value: string) {
  return value === "" ? undefined : Number(value);
}

export function validateStockFilter(draft: StockFilterDraft): StockFilterValidation {
  const minText = draft.minStock.trim();
  const maxText = draft.maxStock.trim();

  if (!isBlankOrStockCount(minText) || !isBlankOrStockCount(maxText)) {
    return { ok: false, message: "Enter whole numbers of 0 or more." };
  }

  const minStock = toStockCount(minText);
  const maxStock = toStockCount(maxText);

  if (minStock !== undefined && maxStock !== undefined && minStock > maxStock) {
    return { ok: false, message: "Minimum stock cannot be larger than maximum stock." };
  }

  return { ok: true, filter: { level: draft.level, minStock, maxStock, order: draft.order } };
}

export function hasStockLimits(filter: StockFilter) {
  const hasLevel = filter.level !== undefined;
  const hasMinimum = filter.minStock !== undefined;
  const hasMaximum = filter.maxStock !== undefined;
  return hasLevel || hasMinimum || hasMaximum;
}

function describeStockRange({ minStock, maxStock }: StockFilter) {
  if (minStock !== undefined && maxStock !== undefined) return `${minStock} to ${maxStock}`;
  if (minStock !== undefined) return `${minStock} or more`;
  if (maxStock !== undefined) return `up to ${maxStock}`;
  return "";
}

export function describeStockFilter(filter: StockFilter | null) {
  if (!filter) return "Stock";

  const levelText = filter.level ? stockLevelLabels[filter.level] : "";
  const limits = [levelText, describeStockRange(filter)].filter(Boolean);
  const orderText = filter.order === "ASC" ? "lowest first" : "highest first";

  return `Stock: ${limits.length > 0 ? limits.join(", ") : orderText}`;
}
