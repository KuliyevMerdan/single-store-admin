import { TItem } from "./general";

export type TCustomer = {
  address?: string;
  phoneNumber?: string;
  note?: string;
  // paymentMethod?: string;
  fullName?: string;
};

// src/types.ts
export interface TOrder {
  id?: number;
  customerId?: number;
  total?: number;
  status?: string;
  createdAt?: string;
  items?: TOrderItem[];
  phoneNumber?: string;
  address?: string;
  comment?: string;
  customerName?: string;
}

export interface TOrderItem {
  id?: number;
  productId?: number;
  quantity?: number;
  subtotal?: number;
  price?: number;
  imageUrl?: string;
  name?: string;
  discount?: number;
  code?: string;
}

export type TOrdersData = {
  [status: string]: TItem<TOrder[]> & { hasMore: boolean };
};
