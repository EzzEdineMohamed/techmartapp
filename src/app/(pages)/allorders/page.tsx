import { getToken } from "next-auth/jwt";
import { headers, cookies } from "next/headers";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";

type CartItem = {
  _id: string;
  product: {
    title: string;
    imageCover: string;
  };
  price: number;
  count: number;
};

type Order = {
  _id: string;
  totalOrderPrice: number;
  isPaid: boolean;
  isDelivered: boolean;
  paymentMethodType: string;
  createdAt: string;
  cartItems: CartItem[];
};

export default async function AllOrdersPage() {
  const token = await getToken({
    req: {
      headers: Object.fromEntries((await headers()).entries()),
      cookies: Object.fromEntries(
        (await cookies()).getAll().map((c) => [c.name, c.value])
      ),
    } as any,
  });

  const userId = token?.userId;

  if (!userId) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Unauthorized</p>
      </div>
    );
  }

  const orders: Order[] = await fetch(
    `https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`,
    { cache: "no-store" }
  ).then((res) => res.json());

  if (!Array.isArray(orders) || orders.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-2xl font-semibold mb-2">No orders yet</h2>
          <p className="text-muted-foreground mb-6">
            Start shopping to see your orders here
          </p>
          <Button asChild>
            <Link href="/products">Start Shopping</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-[90%] max-w-3xl mx-auto py-10 min-h-screen">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold">My Orders</h1>
        <p className="text-muted-foreground mt-1">
          {orders.length} order{orders.length !== 1 ? "s" : ""}
        </p>
      </div>

      <div className="flex flex-col gap-5">
        {orders.map((order) => (
          <div key={order._id} className="border rounded-xl bg-white overflow-hidden">

            {/* Header */}
            <div className="flex justify-between items-start p-4 border-b bg-gray-50">
              <div>
                <p className="text-xs text-muted-foreground">Order ID</p>
                <p className="text-sm font-medium">
                  #{order._id.slice(-8).toUpperCase()}
                </p>
                {/* ← تاريخ الأوردر هنا */}
                <p className="text-xs text-muted-foreground mt-1">
                  {new Date(order.createdAt).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>

              <div className="flex flex-col items-end gap-1.5">
                <span className={`text-xs px-3 py-1 rounded-full ${
                  order.isPaid
                    ? "bg-green-50 text-green-600"
                    : "bg-yellow-50 text-yellow-600"
                }`}>
                  {order.isPaid ? "Paid" : "Pending"}
                </span>
                <span className={`text-xs px-3 py-1 rounded-full ${
                  order.isDelivered
                    ? "bg-green-50 text-green-600"
                    : "bg-gray-100 text-gray-500"
                }`}>
                  {order.isDelivered ? "Delivered" : "Processing"}
                </span>
              </div>
            </div>

            {/* Items */}
            <div className="p-4 flex flex-col gap-3">
              {order.cartItems.map((item) => (
                <div key={item._id} className="flex gap-3 items-center">
                  <img
                    src={item.product.imageCover}
                    alt={item.product.title}
                    className="w-14 h-14 object-contain rounded-lg bg-gray-50"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium line-clamp-1">
                      {item.product.title}
                    </p>
                    <p className="text-xs text-muted-foreground">x{item.count}</p>
                  </div>
                  <p className="text-sm font-medium">{formatPrice(item.price)}</p>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="border-t p-4 flex justify-between items-center">
              <span className="text-xs border rounded-full px-2 py-0.5 capitalize">
                {order.paymentMethodType}
              </span>
              <p className="font-semibold">{formatPrice(order.totalOrderPrice)}</p>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}