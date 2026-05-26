// import { getToken } from "next-auth/jwt";
// import { NextRequest, NextResponse } from "next/server";
// import { toast } from "sonner";

// export async function middleware(request : NextRequest){
// const token = await getToken({ req : request })

// if(token) {
//     NextResponse.next();
// }
// else{
//     toast.error("Please sign in ");
//     return NextResponse.redirect(new URL("auth/login" , request.url))
// }
// }

// export const config = {
//     matcher : ["/cart" , "/wishlist" , "/user" , "/checkout" , "/allorders"]
// }

import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

const protectedRoutes = [
  "/cart",
  "/checkout",
  "/wishlist",
  "/allorders",
  "/user",
];

export async function middleware(request: NextRequest) {
  const token = await getToken({
    req: request,
    secret: process.env.AUTH_SECRET,
  });

  const isProtected = protectedRoutes.some((route) =>
    request.nextUrl.pathname.startsWith(route)
  );

  if (isProtected && !token) {
    const loginUrl = new URL("/auth/login", request.url);
    loginUrl.searchParams.set("callbackUrl", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/cart/:path*",
    "/checkout/:path*",
    "/wishlist/:path*",
    "/allorders/:path*",
    "/user/:path*",
  ],
};