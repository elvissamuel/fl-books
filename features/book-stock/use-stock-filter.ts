"use client";

import { useEffect, useRef, useState } from "react";
import { emptyStockFilterDraft, readStockFilter, type StockFilterDraft } from "@/core/books/stock-filter";

const typingPauseInMilliseconds = 600;

export function useStockFilter(onApply: () => void) {
  const [draft, setDraft] = useState(emptyStockFilterDraft);
  const [appliedDraft, setAppliedDraft] = useState(emptyStockFilterDraft);
  const typingTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(typingTimer.current), []);

  function applyDraft(nextDraft: StockFilterDraft) {
    setAppliedDraft(nextDraft);
    onApply();
  }

  function applyImmediately(nextDraft: StockFilterDraft) {
    window.clearTimeout(typingTimer.current);
    setDraft(nextDraft);
    applyDraft(nextDraft);
  }

  function selectOption(changes: Partial<Pick<StockFilterDraft, "level" | "order">>) {
    applyImmediately({ ...draft, ...changes });
  }

  function typeStockRange(changes: Partial<Pick<StockFilterDraft, "minStock" | "maxStock">>) {
    const nextDraft = { ...draft, ...changes };
    setDraft(nextDraft);
    window.clearTimeout(typingTimer.current);
    typingTimer.current = window.setTimeout(() => applyDraft(nextDraft), typingPauseInMilliseconds);
  }

  function clearFilter() {
    applyImmediately(emptyStockFilterDraft);
  }

  return { draft, ...readStockFilter(appliedDraft), selectOption, typeStockRange, clearFilter };
}
