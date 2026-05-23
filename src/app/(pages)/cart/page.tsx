import { CartWrapper } from "@/components";
import { getToken } from "next-auth/jwt";
import { cookies, headers } from "next/headers";

export default async function cart() {

    const token = await getToken({
    req: {
      headers: Object.fromEntries((await headers()).entries()),
      cookies: Object.fromEntries(
        (await cookies()).getAll().map((c) => [c.name, c.value])
      ),
    } as any,
  });

  const userToken = token?.token as string;


  
  async function getLoggedUserCart() {
    const response = await fetch(
      "https://ecommerce.routemisr.com/api/v2/cart",
      {
        headers: {
          token: userToken,
        },
      },
    ).then((res) => res.json());

    console.log(response);
    
    return response;
  }

  const cartResponse = await getLoggedUserCart();

  return (
    <div className="min-h-screen w-[90%] mx-auto py-7">
      <div>
        <CartWrapper  cartResponse={cartResponse} token={userToken} />
      </div>
    </div>
  );
}
