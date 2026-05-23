"use client"
import { Trash2 } from "lucide-react";
import { useState } from "react";
import { Button } from "../ui/button";
import { Spinner } from "../ui/spinner";
import { WishlistProduct } from "@/interfaces/WishListResponse";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";

type WishListItemComponentProps = {
  item: WishlistProduct;
  removeSpecificWishListItem: (itemId: string) => Promise<void>;
};

export default function WishListItemComponent({ item, removeSpecificWishListItem }: WishListItemComponentProps) {
  const [deleting, setDeleting] = useState(false);

  async function handleDeleteWishListItem() {
    setDeleting(true);
    await removeSpecificWishListItem(item._id);
    setDeleting(false);
  }

  return (
    <div className="flex gap-4 items-center bg-white border rounded-xl p-4">
      {/* Image */}
      <div className="w-20 h-20 shrink-0 rounded-lg bg-gray-50 flex items-center justify-center overflow-hidden">
        <img
          src={item.imageCover}
          alt={item.title}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h3 className="font-medium text-sm line-clamp-1">
          <Link href={`/products/${item._id}`}>
            {item.title}
          </Link>
        </h3>
        <p className="text-xs text-muted-foreground mt-0.5">
          {item.category.name} · {item.brand.name}
        </p>
      </div>

      {/* Price + Delete */}
      <div className="flex flex-col items-end gap-3 shrink-0">
        <span className="font-semibold text-sm">{formatPrice(item.price)}</span>
        <Button
          variant={"destructive"}
          className="cursor-pointer bg-white hover:bg-white text-red-500 transition-colors"
          onClick={handleDeleteWishListItem}
          disabled={deleting}
        >
          {deleting ? (
            <Spinner className="w-4 h-4" />
          ) : (
            <Trash2 className="w-4 h-4" />
          )}
        </Button>
      </div>
    </div>
  );
}