export type CustomerStatus = "active" | "inactive";

export type CustomerListFilter = "all" | "active" | "inactive";

export type Customer = {
  id: string;
  name: string;
  initials: string;
  location: string;
  email: string;
  phone: string;
  totalOrders: number;
  totalSpent: number;
  status: CustomerStatus;
};
