"use client"
import { WishlistResponse } from '@/interfaces/WishListResponse'
import { ShoppingBag } from 'lucide-react';
import { useState } from 'react'
import { Button } from '../ui/button';
import Link from 'next/link';
import WishListItemComponent from './WishListItemComponent';

type WishListWrapperProps = {
  WishListResponse: WishlistResponse;
  token : string;
};

export default function WishListWrapper({ WishListResponse, token }: WishListWrapperProps) {
  const [innerWishListResponse, setInnerWishListResponse] = useState(WishListResponse);

  async function removeSpecificWishListItem(itemId: string) {
    await fetch(
      `https://ecommerce.routemisr.com/api/v1/wishlist/${itemId}`, // ← صلحت الـ URL
      {
        headers: {
          token: token,
        },
        method: "DELETE",
      },
    );

    setInnerWishListResponse((prev) => ({
  ...prev,
  count: prev.count - 1,
  data: prev.data.filter((item) => item._id !== itemId),
}));
  }

  if (innerWishListResponse.count === 0) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="mx-auto text-center">
          <ShoppingBag className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4">Your wishlist is empty</h2>
          <p className="text-muted-foreground mb-6">
            Haven't added anything yet?
          </p>
          <Button variant={"destructive"}>
            <Link href="/products">Start exploring products</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-7 min-h-screen">
      <div className="mb-6">
        <h2 className="text-3xl font-bold">Wishlist</h2>
        <p className="my-2">
          {innerWishListResponse.count} item{innerWishListResponse.count !== 1 ? "s" : ""} in your wishlist
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {innerWishListResponse.data.map((item) => (
          <WishListItemComponent
            key={item._id}
            item={item}
            removeSpecificWishListItem={removeSpecificWishListItem}
          />
        ))}
      </div>
    </div>
  );
}