"use client";
import Link from "next/link";
import { Button } from "../ui/button";
import { ShoppingBag } from "lucide-react";
import { useState } from "react";
import { Spinner } from "../ui/spinner";
import { CartResponse } from "@/interfaces/CartResponse";
import CartItemComponent from "./CartItemComponent";
import { formatPrice } from "@/lib/utils";

type CartProps = {
  cartResponse: CartResponse;
  token: string;
};

export function CartWrapper({ cartResponse, token }: CartProps) {
  const [InnerCartResponse, setInnerCartResponse] = useState(cartResponse);

  const [Clearing, setIsClearing] = useState(false);

  const [Deleting, setisDeleting] = useState(false);

  {
    /* Clearing Cart Function */
  }
  async function ClearCart() {
    setIsClearing(true);
    const response: CartResponse = await fetch(
      "https://ecommerce.routemisr.com/api/v2/cart",
      {
        headers: {
          token: token,
        },
        method: "DELETE",
      },
    ).then((res) => res.json());
    setIsClearing(false);
    setInnerCartResponse(response);

    console.log(response);
  }

  {
    /* Removing Specific Item From Cart Function */
  }
  async function removeSpecificCartItem(itemId: string) {
    setisDeleting(true);
    const response: CartResponse = await fetch(
      "https://ecommerce.routemisr.com/api/v2/cart/" + itemId,
      {
        headers: {
          token: token,
        },
        method: "DELETE",
      },
    ).then((res) => res.json());
    setisDeleting(false);
    setInnerCartResponse(response);
    console.log(response);
  }

  {
    /* Update Cart Item Count Function*/
  }
  async function UpdateCartItemCount(itemId: string, count: number) {
    setisDeleting(true);
    const response: CartResponse = await fetch(
      "https://ecommerce.routemisr.com/api/v2/cart/" + itemId,
      {
        headers: {
          token: token,
          "content-type": "application/json",
        },
        method: "PUT",
        body: JSON.stringify({
          count,
        }),
      },
    ).then((res) => res.json());
    setisDeleting(false);
    setInnerCartResponse(response);
    console.log(response);
  }

  {
    /* if we have not products show empty cart state component */
  }
  if (!InnerCartResponse.data || InnerCartResponse.data.products.length === 0) {
    return (
      <>
        <div className="min-h-screen flex justify-center items-center">
          <div className="w-[90%] mx-auto text-center">
            <ShoppingBag className="h-16 w-16 text-muted-forground mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4"> your cart is empty </h2>
            <p className="text-muted-foreground mb-6">
              have not any product in your cart ?
            </p>
            <Button variant={"ghost"}>
              <Link href={"/products"}> Start Shopping </Link>
            </Button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="mb-3">
        <h2 className="text-3xl font-bold"> Shopping cart </h2>
        <p className="my-2">
          {InnerCartResponse.numOfCartItems} item
          {InnerCartResponse.numOfCartItems !== 1 ? "s" : ""} in Your Cart
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6">
        {/* Items List */}
        <div className="flex flex-col gap-4">
          {InnerCartResponse.data.products.map((item) => (
            <div key={item._id}>
              <CartItemComponent
                item={item}
                removeSpecificCartItem={removeSpecificCartItem}
                UpdateCartItemCount={UpdateCartItemCount}
              />
            </div>
          ))}

          {/* Clear Cart Button */}
          <Button
            className="w-25 cursor-pointer"
            variant={"default"}
            onClick={ClearCart}
            disabled={Clearing}
          >
            {Clearing ? (
              <>
                <Spinner className="w-4 h-4" /> wait...
              </>
            ) : (
              <>Clear Cart</>
            )}
          </Button>
        </div>

        {/* Order Summary */}
        <div className="bg-white border rounded-xl p-5 h-fit sticky top-6">
          <h2 className="text-lg font-semibold mb-4">Order summary</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal ({InnerCartResponse.numOfCartItems} items)</span>
              <span>{formatPrice(InnerCartResponse.data.totalCartPrice)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Shipping</span>
              <span className="text-green-600">Free</span>
            </div>
            <div className="border-t pt-3 flex justify-between font-semibold text-base">
              <span>Total</span>
              <span>{formatPrice(InnerCartResponse.data.totalCartPrice)}</span>
            </div>
          </div>
          <Button variant={"default"} className="w-full mt-4">
            <Link href={"/checkout/" + cartResponse.cartId}>
              Proceed to checkout
            </Link>
          </Button>
          <Link
            href="/products"
            className="block text-center text-xs text-muted-foreground mt-3 hover:underline"
          >
            ← Continue shopping
          </Link>
        </div>
      </div>
    </>
  );
}
