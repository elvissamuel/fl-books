"use client";

import { Store, Truck } from "lucide-react";
import { compactCardClassName, compactCardTitleClassName } from "@/components/dashboard/compact-card-styles";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { FulfillmentSlice } from "@/core/dashboard/types";

const tones = {
  delivery: "bg-[#f5a524]",
  pickup: "bg-[#3caf6e]",
  unknown: "bg-neutral-300",
} as const;

export function FulfillmentCard({ slices }: { slices: FulfillmentSlice[] }) {
  return (
    <Card size="sm" className={`${compactCardClassName} shadow-[0_1px_2px_rgba(16,24,40,0.04)] ring-neutral-200/80`}>
      <CardHeader>
        <CardTitle className={compactCardTitleClassName}>Fulfillment</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {slices.map((slice) => (
          <FulfillmentRow key={slice.id} slice={slice} />
        ))}
      </CardContent>
    </Card>
  );
}

function FulfillmentRow({ slice }: { slice: FulfillmentSlice }) {
  const Icon = slice.id === "delivery" ? Truck : slice.id === "pickup" ? Store : Store;

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-3 text-xs">
        <span className="flex items-center gap-2 text-neutral-700">
          <Icon className="size-4 text-neutral-500" strokeWidth={1.75} />
          {slice.label}
        </span>
        <span className="font-medium text-neutral-800 tabular-nums">{slice.percent}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-neutral-100">
        <div
          className={`h-full rounded-full ${tones[slice.id]}`}
          style={{ width: `${slice.percent}%` }}
        />
      </div>
    </div>
  );
}
