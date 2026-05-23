import { getToken } from "next-auth/jwt";
import { cookies, headers } from "next/headers";

{ /* AddProductToCart Function */ }
export async function addProductToCart(productId: string) {
  "use server";
    const token = await getToken({
    req: {
      headers: Object.fromEntries((await headers()).entries()),
      cookies: Object.fromEntries(
        (await cookies()).getAll().map((c) => [c.name, c.value])
      ),
    } as any,
  });

  const userToken = token?.token as string;

  const response = await fetch("https://ecommerce.routemisr.com/api/v2/cart", {
    method: "POST",
    body: JSON.stringify({
      productId: productId,
    }),
    headers: {
      token: userToken,
      "content-type": "application/json",
    },
  });

  const data = await response.json();
  return data;
}


{/* AddProductToWishList Function */}

export async function addProductToWishList(productId: string) {
  "use server";
     const token = await getToken({
    req: {
      headers: Object.fromEntries((await headers()).entries()),
      cookies: Object.fromEntries(
        (await cookies()).getAll().map((c) => [c.name, c.value])
      ),
    } as any,
  });

  const userToken = token?.token as string;

  const response = await fetch(
    "https://ecommerce.routemisr.com/api/v1/wishlist",
    {
      method: "POST",
      body: JSON.stringify({
        productId: productId,
      }),
      headers: {
        token: userToken,
        "content-type": "application/json",
      },
    },
  );

    const data = await response.json();
  return data;
}

