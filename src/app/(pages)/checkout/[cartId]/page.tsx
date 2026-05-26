import CheckoutWrapper from '@/components/orders/CheckoutWrapper';
import { AddressResponse } from '@/interfaces/AddressResponse';
import { getToken } from 'next-auth/jwt';
import { cookies, headers } from 'next/headers';

type CheckOutDetailsProps = {
  params : Promise< {cartId : string} >
}

export default async function checkout( props : CheckOutDetailsProps ) {
  
  // bring CartId 
  const cartId = await props.params.then((response) => response.cartId);

    const token = await getToken({
    req: {
      headers: Object.fromEntries((await headers()).entries()),
      cookies: Object.fromEntries(
        (await cookies()).getAll().map((c) => [c.name, c.value])
      ),
    } as any,
  });

const userToken = token?.token as string; // ← token مش sub


  async function getLoggedUserAddresees() : Promise<AddressResponse> {
    const response = await fetch(
      "https://ecommerce.routemisr.com/api/v1/addresses",
      {
        headers: {
          token: userToken,
        },
      },
    ).then((res) => res.json());

    console.log(response);
    
    return response;
  }

  const response : AddressResponse = await getLoggedUserAddresees();

  console.log(response);

  return (
    <div className='w-[90%] mx-auto min-h-screen'>
      <CheckoutWrapper response={response} cartId={cartId} userToken={userToken}/>
    </div>
  )
}
