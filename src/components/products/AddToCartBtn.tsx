"use client";
import { useState } from "react";
import { Button } from "../ui/button";
import { ShoppingBag } from "lucide-react";
import { Spinner } from "../ui/spinner";
import { toast } from "sonner";
import { useSession } from "next-auth/react";

type AddToCartBtnProps = {
  addProductToCart: (productId: string) => Promise<{ message: string }>;
  productId: string;
};

export function AddToCartBtn({
  addProductToCart,
  productId,
}: AddToCartBtnProps) {
  const [Loading, setLoading] = useState(false);

  {
    /* what we say here is when Product adding to Cart appear Loadingstate */
  }

  {
    /* we need user session to check if user is authenticated or not , 
    if true add product to cart successfully if not appear toast say that "please sign in first" */
  }
  const { status } = useSession();


  async function handleAddtoCart() {
    if (status === "unauthenticated") {
      toast.error("Please sign in first", {
        description: "You need to sign in to add products to your cart",
      });
      return;
    } 
    setLoading(true);
    try {
      const response = await addProductToCart(productId);
      toast.success(response.message);
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full flex items-center justify-center gap-2 transition duration-300 text-white">
      <Button
        variant={"default"}
        size={"default"}
        className="w-full cursor-pointer"
        onClick={handleAddtoCart}
        disabled={Loading}
      >
        {Loading ? (
          <>
            <Spinner className="w-4 h-4" /> Adding to cart
          </>
        ) : (
          <>
            <ShoppingBag /> Add To Cart
          </>
        )}
      </Button>
    </div>
  );
}
