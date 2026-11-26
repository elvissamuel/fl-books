export type PlatformSetting = {
  id: number;
  weightBaseAllowanceKg: number;
  weightRatePerAdditionalKg: number;
  includeTaxForOrderCheckOut: boolean;
  version: number;
  createdAt: string;
  updatedAt: string;
};

export type PlatformSettingUpdateRequest = {
  weightBaseAllowanceKg: number;
  weightRatePerAdditionalKg: number;
  includeTaxForOrderCheckOut: boolean;
  version: number;
};
