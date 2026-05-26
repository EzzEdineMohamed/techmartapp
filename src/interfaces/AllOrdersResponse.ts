import { User } from "./User";

export interface AllOrdersResponse {
  results: number;
  metadata?: Metadata;
  data: Order[];
}

export interface Metadata {
  currentPage: number;
  numberOfPages: number;
  limit: number;
  nextPage?: number;
}

export interface Order {
  _id: string;
  user: User;
  cartItems: CartItem[];
  shippingAddress: ShippingAddress;
  paymentMethodType: string;
  totalOrderPrice: number;
  isPaid: boolean;
  paidAt?: string;
  isDelivered: boolean;
  deliveredAt?: string;
  createdAt: string;
  updatedAt: string;
  id: string;
}


export interface ShippingAddress {
  details: string;
  phone: string;
  city: string;
}