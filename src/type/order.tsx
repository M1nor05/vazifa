export type OrderStatus = | "PENDING" | "PROCESSING"| "SHIPPED"| "DELIVERED"| "CANCELLED";

export type PaymentMethod = "CARD" | "CASH" | "TRANSFER";
export type PaymentStatus = "PAID" | "UNPAID" | "REFUNDED";


export interface Customer {
  id: string;
  name: string;
  email: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  total: number;
}

export interface OrderSummary {
  itemsCount: number;
  totalQuantity: number;
  subTotal: number;
  tax: number;
  discount: number;
  grandTotal: number;
}

export interface Payment {
  method: PaymentMethod;
  status: PaymentStatus;
}

export interface Order {
  id: string;
  orderNumber: string;
  customer: Customer;
  items: OrderItem[];
  summary: OrderSummary;
  status: OrderStatus;
  payment: Payment;
  createdAt: string; 
  updatedAt: string;
}
