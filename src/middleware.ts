import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";
import { toast } from "sonner";

export async function middleware(request : NextRequest){
const token = await getToken({ req : request })

if(token) {
    NextResponse.next();
}
else{
    toast.error("Please sign in ");
    return NextResponse.redirect(new URL("auth/login" , request.url))
}
}

export const config = {
    matcher : ["/cart" , "/wishlist" , ]
}