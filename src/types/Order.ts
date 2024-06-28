// src/types.ts
export interface Order {
    id: number;
    customerId: number;
    total: number;
    status: string;
    createdAt: string;
  }
  
  export interface OrderItem {
    id: number;
    productId: number;
    quantity: number;
    subTotal: number;
  }
  