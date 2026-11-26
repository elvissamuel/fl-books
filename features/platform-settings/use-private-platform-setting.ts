"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { PlatformSettingUpdateRequest } from "@/core/platform-settings/platform-setting";
import { unwrapAction } from "@/features/auth/unwrap-action";
import { platformSettingsKeys } from "@/features/platform-settings/query-keys";
import {
  getPrivatePlatformSetting,
  updatePrivatePlatformSetting,
} from "@/infrastructure/platform-settings/private-platform-settings-actions";

export function usePrivatePlatformSetting() {
  return useQuery({
    queryKey: platformSettingsKeys.privateSetting(),
    queryFn: async () => unwrapAction(await getPrivatePlatformSetting()),
    retry: false,
  });
}

export function useUpdatePrivatePlatformSetting() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (request: PlatformSettingUpdateRequest) =>
      unwrapAction(await updatePrivatePlatformSetting(request)),
    onSuccess: (saved) => {
      queryClient.setQueryData(platformSettingsKeys.privateSetting(), saved);
    },
    onError: () => queryClient.invalidateQueries({ queryKey: platformSettingsKeys.privateSetting() }),
  });
}
