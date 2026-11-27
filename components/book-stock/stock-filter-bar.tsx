"use client";

import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { stockLevelOptions, stockOrderOptions, type StockFilterDraft } from "@/core/books/stock-filter";

function FilterSelect<Value extends string>({
  label,
  emptyOptionLabel,
  options,
  selectedValue,
  onSelect,
}: {
  label: string;
  emptyOptionLabel: string;
  options: { value: Value; label: string }[];
  selectedValue: Value | undefined;
  onSelect: (value: Value | undefined) => void;
}) {
  function selectByValue(value: string) {
    onSelect(options.find((option) => option.value === value)?.value);
  }

  return (
    <label className="relative">
      <span className="sr-only">{label}</span>
      <select
        value={selectedValue ?? ""}
        onChange={(event) => selectByValue(event.target.value)}
        className="h-8 appearance-none rounded-full border border-neutral-200 bg-white pr-8 pl-3 text-xs font-medium text-neutral-700 outline-none focus:border-brand focus:ring-2 focus:ring-brand/15"
      >
        <option value="">{emptyOptionLabel}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 size-3.5 -translate-y-1/2 text-neutral-400" />
    </label>
  );
}

function StockCountInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label>
      <span className="sr-only">{label}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        inputMode="numeric"
        placeholder={label}
        className="h-8 w-32 rounded-full border border-neutral-200 bg-white px-3 text-xs text-neutral-800 outline-none placeholder:text-neutral-400 focus:border-brand focus:ring-2 focus:ring-brand/15"
      />
    </label>
  );
}

export function StockFilterBar({
  draft,
  onSelectOption,
  onTypeStockRange,
  onClear,
}: {
  draft: StockFilterDraft;
  onSelectOption: (changes: Partial<Pick<StockFilterDraft, "level" | "order">>) => void;
  onTypeStockRange: (changes: Partial<Pick<StockFilterDraft, "minStock" | "maxStock">>) => void;
  onClear: () => void;
}) {
  const hasNoSelection = !draft.level && !draft.order;
  const hasNoTypedRange = draft.minStock === "" && draft.maxStock === "";
  const hasNothingToClear = hasNoSelection && hasNoTypedRange;

  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by stock">
      <FilterSelect
        label="Stock level"
        emptyOptionLabel="All stock levels"
        options={stockLevelOptions}
        selectedValue={draft.level}
        onSelect={(level) => onSelectOption({ level })}
      />
      <StockCountInput
        label="Minimum stock"
        value={draft.minStock}
        onChange={(minStock) => onTypeStockRange({ minStock })}
      />
      <StockCountInput
        label="Maximum stock"
        value={draft.maxStock}
        onChange={(maxStock) => onTypeStockRange({ maxStock })}
      />
      <FilterSelect
        label="Order by stock"
        emptyOptionLabel="Order by stock"
        options={stockOrderOptions}
        selectedValue={draft.order}
        onSelect={(order) => onSelectOption({ order })}
      />
      <Button
        type="button"
        variant="outline"
        className="h-8 rounded-full px-3 text-xs"
        disabled={hasNothingToClear}
        onClick={onClear}
      >
        Clear
      </Button>
    </div>
  );
}
