export const platformSettingsKeys = {
  all: ["platform-settings"] as const,
  privateSetting: () => [...platformSettingsKeys.all, "private", "setting"] as const,
  stockThresholds: () => [...platformSettingsKeys.all, "private", "stock-thresholds"] as const,
};
