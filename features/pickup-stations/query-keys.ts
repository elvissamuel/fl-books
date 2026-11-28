import type {
  DeliveryOutletFilterQuery,
  DeliveryOutletListQuery,
} from "@/core/pickup-stations/delivery-outlet-api";
import type {
  PickupLocationFilterQuery,
  PickupLocationListQuery,
} from "@/core/pickup-stations/private-api";

export const pickupStationKeys = {
  all: ["pickup-stations"] as const,
  privateList: (query: PickupLocationListQuery) =>
    [...pickupStationKeys.all, "private", query] as const,
  privateFilter: (query: PickupLocationFilterQuery) =>
    [...pickupStationKeys.all, "filter", query] as const,
  detail: (locationId: string) => [...pickupStationKeys.all, "detail", locationId] as const,
  weightPricing: (locationId: string) =>
    [...pickupStationKeys.all, "weight-pricing", locationId] as const,
  statistics: () => [...pickupStationKeys.all, "statistics"] as const,
  outletList: (query: DeliveryOutletListQuery) =>
    [...pickupStationKeys.all, "outlet-list", query] as const,
  outletFilter: (query: DeliveryOutletFilterQuery) =>
    [...pickupStationKeys.all, "outlet-filter", query] as const,
  outletDetail: (outletId: string) => [...pickupStationKeys.all, "outlet", outletId] as const,
  outletStatistics: () => [...pickupStationKeys.all, "outlet-statistics"] as const,
};
