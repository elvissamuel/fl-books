"use client";

import type { PlatformSetting, PlatformSettingUpdateRequest } from "@/core/platform-settings/platform-setting";
import { browserApi } from "@/infrastructure/http/browser-api";

const platformSettingPath = "/api/v1/platform-settings/private";

export async function getPrivatePlatformSetting() {
  return browserApi<PlatformSetting>(platformSettingPath);
}

export async function updatePrivatePlatformSetting(request: PlatformSettingUpdateRequest) {
  return browserApi<PlatformSetting>(platformSettingPath, { method: "PUT", json: request });
}
