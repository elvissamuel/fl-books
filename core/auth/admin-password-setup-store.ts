import type { PendingPasswordSetup } from "@/core/auth/types";

export interface AdminPasswordSetupStore {
  save(setup: PendingPasswordSetup): Promise<void>;
  read(): Promise<PendingPasswordSetup | null>;
  clear(): Promise<void>;
}
