"use client"
import { Minus, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { Button } from "../ui/button";
import { Spinner } from "../ui/spinner";
import { CartProduct } from "@/interfaces/CartResponse";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";

type CartItemComponentProps = {
  item: CartProduct;
  removeSpecificCartItem: (itemId: string) => Promise<void>;
  UpdateCartItemCount: (itemId: string, count: number) => Promise<void>;
};

export default function CartItemComponent({ item , removeSpecificCartItem , UpdateCartItemCount }: CartItemComponentProps) {
  
  {/* State for handling loading states */ }
  const [Deleting, setisDeleting] = useState(false);
  const [isIncreasing, setisIncreasing] = useState(false);
  const [isDecreasing, setisDecreasing] = useState(false);

  {/* Loading State of Deleting Cart Item */}
  async function handleDeleteCartItem() {
    setisDeleting(true);
    await removeSpecificCartItem(item.product._id);
    setisDeleting(false);
  }

  async function handleUpdateCartItemCount(productCount: number) {

  { /* 
    making condition means if we increase Or Decrease
    product count in cart active one of cart count
    states to turn on loading state to cart count 
  */}

    if (productCount > item.count) {
      setisIncreasing(true);
    } else {
      setisDecreasing(true);
    }

    await UpdateCartItemCount(item.product._id, productCount);

    {/* after that turn off product cound loading state */}
      
    
    setisIncreasing(false);
    setisDecreasing(false);
  }

  return (
    <div className="flex gap-4 items-center bg-white border rounded-xl p-4">
      {/* Image */}
      <div className="w-20 h-20 shrink-0 rounded-lg bg-gray-50 flex items-center justify-center overflow-hidden">
        <img
          src={item.product.imageCover}
          alt={item.product.title}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Cart Item Card */}
      <div className="flex-1 min-w-0">
        <h3 className="font-medium text-sm line-clamp-1">
          <Link href={`/products/${item.product.id}`}>
            {item.product.title}
          </Link>
        </h3>
        <p className="text-xs text-muted-foreground mt-0.5 mb-3">
          {item.product.category.name} · {item.product.brand.name}
        </p>
        {/* Qty Controls */}
        <div className="flex items-center gap-2">
          <Button
            className="cursor-pointer w-7 h-7 rounded-lg border flex items-center justify-center bg-black transition-colors"
            onClick={() => handleUpdateCartItemCount(item.count - 1)}
            disabled={item.count == 1 || isDecreasing}
          >
            {isDecreasing ? (
              <Spinner className="w-4 h-4" />
            ) : (
              <Minus className="w-3 h-3" />
            )}
          </Button>
          <span className="text-sm font-medium w-5 text-center">
            {item.count}
          </span>
          <Button
            onClick={() => handleUpdateCartItemCount(item.count + 1)}
            disabled={item.count >= item.product.quantity || isIncreasing}
            className="cursor-pointer w-7 h-7 rounded-lg border flex items-center justify-center transition-colors"
          >
            {isIncreasing ? (<Spinner className="w-4 h-4" /> ) : ( <Plus className="w-3 h-3" />)}
          </Button>
        </div>
      </div>

      {/* Delete All Products From Cart */}
      <div className="flex flex-col items-end gap-3 shrink-0">
        <span className="font-semibold text-sm">{formatPrice(item.price)}</span>
        <Button
          variant={"destructive"}
          className="cursor-pointer bg-white hover:bg-white text-red-500 transition-colors"
          onClick={handleDeleteCartItem}
          disabled={Deleting}
          
        >
          {Deleting ? (
            <>
              <Spinner className="w-4 h-4" />
            </>
          ) : (
            <Trash2 className="w-4 h-4" />
          )}
        </Button>
      </div>
    </div>
  );
}
