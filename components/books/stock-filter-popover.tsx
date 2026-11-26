"use client";

import { useState, type FormEvent } from "react";
import { ChevronDown } from "lucide-react";
import { Popover } from "radix-ui";
import { AnimatedMessage } from "@/components/feedback/animated-message";
import { Button } from "@/components/ui/button";
import { bookStockLevels } from "@/core/books/private-api";
import {
  describeStockFilter,
  stockLevelLabels,
  toStockFilterDraft,
  validateStockFilter,
  type StockFilter,
  type StockFilterDraft,
  type StockOrder,
} from "@/core/books/stock-filter";
import { cn } from "@/lib/utils";

const levelOptions = [
  { value: undefined, label: "Any" },
  ...bookStockLevels.map((level) => ({ value: level, label: stockLevelLabels[level] })),
];

const orderOptions: { value: StockOrder; label: string }[] = [
  { value: "ASC", label: "Lowest first" },
  { value: "DESC", label: "Highest first" },
];

export function filterPillClassName(selected: boolean) {
  return cn(
    "h-8 rounded-full border bg-white px-3 text-xs font-medium",
    selected ? "border-brand text-brand" : "border-neutral-200 text-neutral-500 hover:bg-neutral-50",
  );
}

function OptionGroup<Value extends string | undefined>({
  legend,
  options,
  selectedValue,
  onSelect,
}: {
  legend: string;
  options: { value: Value; label: string }[];
  selectedValue: Value;
  onSelect: (value: Value) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-xs font-medium text-neutral-900">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.label}
            type="button"
            aria-pressed={option.value === selectedValue}
            onClick={() => onSelect(option.value)}
            className={filterPillClassName(option.value === selectedValue)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function StockCountInput({
  label,
  placeholder,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="flex flex-1 flex-col gap-1.5 text-xs font-medium text-neutral-900">
      {label}
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        inputMode="numeric"
        placeholder={placeholder}
        className="h-9 w-full rounded-lg border border-neutral-200 bg-white px-3 text-sm font-normal text-neutral-800 outline-none placeholder:text-neutral-400 focus:border-brand focus:ring-2 focus:ring-brand/15"
      />
    </label>
  );
}

function StockFilterForm({
  appliedFilter,
  onApply,
  onClear,
}: {
  appliedFilter: StockFilter | null;
  onApply: (filter: StockFilter) => void;
  onClear: () => void;
}) {
  const [draft, setDraft] = useState(() => toStockFilterDraft(appliedFilter));
  const [validationMessage, setValidationMessage] = useState("");

  function changeDraft(changes: Partial<StockFilterDraft>) {
    setDraft((current) => ({ ...current, ...changes }));
    setValidationMessage("");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validateStockFilter(draft);
    if (!validation.ok) {
      setValidationMessage(validation.message);
      return;
    }
    onApply(validation.filter);
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <OptionGroup
        legend="Stock level"
        options={levelOptions}
        selectedValue={draft.level}
        onSelect={(level) => changeDraft({ level })}
      />
      <div className="flex gap-3">
        <StockCountInput
          label="Minimum stock"
          placeholder="No minimum"
          value={draft.minStock}
          onChange={(minStock) => changeDraft({ minStock })}
        />
        <StockCountInput
          label="Maximum stock"
          placeholder="No maximum"
          value={draft.maxStock}
          onChange={(maxStock) => changeDraft({ maxStock })}
        />
      </div>
      <OptionGroup
        legend="Order by stock"
        options={orderOptions}
        selectedValue={draft.order}
        onSelect={(order) => changeDraft({ order })}
      />
      <AnimatedMessage message={validationMessage} className="text-xs text-danger" />
      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" className="h-8 rounded-full px-3 text-xs" onClick={onClear}>
          Clear
        </Button>
        <Button type="submit" className="h-8 rounded-full px-4 text-xs">
          Apply
        </Button>
      </div>
    </form>
  );
}

export function StockFilterPopover({
  appliedFilter,
  onChange,
}: {
  appliedFilter: StockFilter | null;
  onChange: (filter: StockFilter | null) => void;
}) {
  const [open, setOpen] = useState(false);

  function changeAndClose(filter: StockFilter | null) {
    onChange(filter);
    setOpen(false);
  }

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger asChild>
        <button
          type="button"
          className={cn(filterPillClassName(appliedFilter !== null), "inline-flex items-center gap-1.5")}
        >
          {describeStockFilter(appliedFilter)}
          <ChevronDown className="size-3.5" />
        </button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          align="end"
          sideOffset={8}
          aria-label="Filter by stock"
          className="z-50 w-80 max-w-[calc(100vw-2rem)] rounded-xl border border-neutral-200 bg-white p-4"
        >
          <StockFilterForm
            appliedFilter={appliedFilter}
            onApply={changeAndClose}
            onClear={() => changeAndClose(null)}
          />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
