type Order = {
  _id: string;
  totalOrderPrice: number;
  isPaid: boolean;
  isDelivered: boolean;
  paymentMethodType: string;
  createdAt: string;
  cartItems: CartItem[];
};

type CartItem = {
  _id: string;
  product: {
    title: string;
    imageCover: string;
  };
  price: number;
  count: number;
};

