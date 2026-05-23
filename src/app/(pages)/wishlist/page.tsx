import WishListWrapper from '@/components/wishlist/WishListWrapper';
import { WishlistResponse } from '@/interfaces/WishListResponse';
import { getToken } from 'next-auth/jwt';
import { cookies, headers } from 'next/headers';

export default async function wishlist() {

    const token = await getToken({
    req: {
      headers: Object.fromEntries(await headers()),
      cookies: Object.fromEntries(
        (await cookies()).getAll().map((c) => [c.name, c.value])
      ),
    } as any,
  });

  const userToken = token?.token as string; // ← اللي حطيناه في الـ JWT callback

    async function getLoggedUserWishList() {
    const response = await fetch(
      "https://ecommerce.routemisr.com/api/v1/wishlist",
      {
        headers: {
          token: userToken,
        },
      },
    ).then((res) => res.json());

    console.log(response);
    
    return response;
  }

  const WishListResponse : WishlistResponse = await getLoggedUserWishList();

  return (
    <div className='min-h-screen w-[90%] mx-auto py-7' >
      <WishListWrapper WishListResponse={WishListResponse} token={userToken} />
    </div>
  )
}
