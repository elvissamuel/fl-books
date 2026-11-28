export type WeightPrice = {
  minWeightInKg: number;
  maxWeightInKg: number;
  price: number;
};

export type WeightPriceTier = WeightPrice & { id: string };

export type WeightRangeDraft = {
  key: string;
  tierId?: string;
  minKg: string;
  maxKg: string;
  price: string;
};

export type WeightRange = WeightPrice & { key: string; tierId?: string };

export type WeightRangesCheck = { ok: true; ranges: WeightRange[] } | { ok: false; message: string };

export function toWeightRangeDrafts(tiers: WeightPriceTier[]): WeightRangeDraft[] {
  const lightestFirst = [...tiers].sort((first, second) => first.minWeightInKg - second.minWeightInKg);
  return lightestFirst.map((tier) => ({
    key: tier.id,
    tierId: tier.id,
    minKg: String(tier.minWeightInKg),
    maxKg: String(tier.maxWeightInKg),
    price: String(tier.price),
  }));
}

function parseAmount(value: string) {
  const isDecimalNumber = /^\d+(\.\d+)?$/.test(value.trim());
  return isDecimalNumber ? Number(value) : null;
}

function hasOverlap(ranges: WeightRange[]) {
  const lightestFirst = [...ranges].sort((first, second) => first.minWeightInKg - second.minWeightInKg);
  return lightestFirst.some((range, index) => {
    const lighterRange = lightestFirst[index - 1];
    return lighterRange !== undefined && range.minWeightInKg < lighterRange.maxWeightInKg;
  });
}

export function checkWeightRanges(drafts: WeightRangeDraft[]): WeightRangesCheck {
  const ranges: WeightRange[] = [];

  for (const [index, draft] of drafts.entries()) {
    const minWeightInKg = parseAmount(draft.minKg);
    const maxWeightInKg = parseAmount(draft.maxKg);
    const price = parseAmount(draft.price);

    if (minWeightInKg === null || maxWeightInKg === null || price === null) {
      return { ok: false, message: `Enter numbers of 0 or more in every field of range ${index + 1}.` };
    }
    if (maxWeightInKg <= minWeightInKg) {
      return { ok: false, message: `Max kg must be larger than min kg in range ${index + 1}.` };
    }
    ranges.push({ key: draft.key, tierId: draft.tierId, minWeightInKg, maxWeightInKg, price });
  }

  if (hasOverlap(ranges)) {
    return { ok: false, message: "Weight ranges cannot overlap." };
  }

  return { ok: true, ranges };
}

function hasSamePricing(first: WeightPrice, second: WeightPrice) {
  const sameMinimum = first.minWeightInKg === second.minWeightInKg;
  const sameMaximum = first.maxWeightInKg === second.maxWeightInKg;
  const samePrice = first.price === second.price;
  return sameMinimum && sameMaximum && samePrice;
}

export function planWeightPriceChanges(savedTiers: WeightPriceTier[], ranges: WeightRange[]) {
  const removedTierIds = savedTiers
    .filter((tier) => !ranges.some((range) => range.tierId === tier.id))
    .map((tier) => tier.id);
  const changedRanges = ranges.flatMap((range) => {
    const savedTier = savedTiers.find((tier) => tier.id === range.tierId);
    const isChanged = savedTier !== undefined && !hasSamePricing(savedTier, range);
    return isChanged ? [{ tierId: savedTier.id, range }] : [];
  });
  const addedRanges = ranges.filter((range) => !range.tierId);

  return { removedTierIds, changedRanges, addedRanges };
}
