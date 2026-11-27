export type AdminStatus = "active" | "inactive";

export type AdminPermission =
  | "dashboard"
  | "books"
  | "orders"
  | "customers"
  | "pickup-stations"
  | "administration"
  | "settings";

export type AdminListFilter = "all" | AdminStatus;
