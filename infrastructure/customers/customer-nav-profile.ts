import "server-only";

import { privateCustomersApi } from "@/infrastructure/customers/http-private-customers-api";

const unknownCustomer = { name: "", pictureUrl: "" };

export async function customerNavProfile(accessToken: string) {
  try {
    const response = await privateCustomersApi.getProfile(accessToken);
    const profile = response.data;
    if (!profile) return unknownCustomer;

    const fullName = [profile.firstName, profile.lastName].filter(Boolean).join(" ").trim();
    return {
      name: fullName || profile.emailAddress,
      pictureUrl: profile.profilePictureUrl?.trim() ?? "",
    };
  } catch {
    return unknownCustomer;
  }
}
