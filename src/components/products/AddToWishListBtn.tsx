"use client";
import { useState } from "react";
import { Heart } from "lucide-react";
import { Button } from "../ui/button";
import { toast } from "sonner";
import { Spinner } from "../ui/spinner";
import { useSession } from "next-auth/react";

type AddToWishListProps = {
  addProductToWishList: (productId: string) => Promise<{ message: string }>;
  productId: string;
};

export default function AddToWishListBtn({
  addProductToWishList,
  productId,
}: AddToWishListProps) {
  const [Loading, setLoading] = useState(false);

  const { status } = useSession();


  {
    /* Loading State */
  }
  async function handleAddtoWishList() {
    if (status === "unauthenticated") {
      toast.error("Please sign in first", {
        description: "You need to sign in to add products to your wishList",
      });
      return;
    }
     setLoading(true);
    try {
      const response = await addProductToWishList(productId);
      toast.success(response.message);
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleAddtoWishList}
      disabled={Loading}
      className="cursor-pointer"
    >
      {Loading ? (
        <>
          <Spinner className="w-4 h-4" />
        </>
      ) : (
        <>
          <Heart className="w-4.5 h-4.5" />
        </>
      )}
    </button>
  );
}
