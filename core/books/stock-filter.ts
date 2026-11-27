import { bookStockLevels, type BookListQuery, type BookStockLevel } from "@/core/books/private-api";

export type StockOrder = "ASC" | "DESC";

export type StockFilter = {
  level?: BookStockLevel;
  minStock?: number;
  maxStock?: number;
  order?: StockOrder;
};

export type StockFilterDraft = {
  level?: BookStockLevel;
  minStock: string;
  maxStock: string;
  order?: StockOrder;
};

const largestStockCount = 2147483647;

const stockLevelLabels: Record<BookStockLevel, string> = {
  OUT_OF_STOCK: "Out of stock",
  LOW: "Low stock",
  MEDIUM: "Medium stock",
  HIGH: "High stock",
};

export const stockLevelOptions = bookStockLevels.map((level) => ({ value: level, label: stockLevelLabels[level] }));

export const stockOrderOptions: { value: StockOrder; label: string }[] = [
  { value: "ASC", label: "Lowest stock first" },
  { value: "DESC", label: "Highest stock first" },
];

export const emptyStockFilterDraft: StockFilterDraft = { minStock: "", maxStock: "" };

function isBlankOrStockCount(value: string) {
  if (value === "") return true;
  const isWholeNumber = /^\d+$/.test(value);
  return isWholeNumber && Number(value) <= largestStockCount;
}

function toStockCount(value: string) {
  return value === "" ? undefined : Number(value);
}

function describeRangeProblem(minText: string, maxText: string) {
  if (!isBlankOrStockCount(minText) || !isBlankOrStockCount(maxText)) {
    return "Enter whole numbers of 0 or more.";
  }

  const hasBothLimits = minText !== "" && maxText !== "";
  const isReversed = hasBothLimits && Number(minText) > Number(maxText);
  return isReversed ? "Minimum stock cannot be larger than maximum stock." : "";
}

export function readStockFilter(draft: StockFilterDraft) {
  const minText = draft.minStock.trim();
  const maxText = draft.maxStock.trim();
  const rangeProblem = describeRangeProblem(minText, maxText);
  const stockRange = rangeProblem ? {} : { minStock: toStockCount(minText), maxStock: toStockCount(maxText) };
  const filter: StockFilter = { level: draft.level, order: draft.order, ...stockRange };
  const hasCriteria = Object.values(filter).some((value) => value !== undefined);

  return { stockFilter: hasCriteria ? filter : null, rangeProblem };
}

export function toBookListStockQuery(filter: StockFilter) {
  return {
    stockLevel: filter.level,
    minStock: filter.minStock,
    maxStock: filter.maxStock,
    sortBy: filter.order ? "stockQuantity" : undefined,
    direction: filter.order,
  } satisfies Partial<BookListQuery>;
}
