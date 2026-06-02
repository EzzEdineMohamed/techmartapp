"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Cpu, Heart, LogIn, LogOut, Menu, ShoppingCart } from "lucide-react";
import { Button } from "../ui/button";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import { useState } from "react";
import { signOut, useSession } from "next-auth/react";
import { Spinner } from "../ui/spinner";

export default function Navbar() {
  const pathName = usePathname();
  const [open, setOpen] = useState(false);

  const session = useSession();
  console.log(session);

  const navItems = [
    { name: "Products", href: "/products" },
    { name: "Brands", href: "/brands" },
    { name: "Categories", href: "/categories" },
  ];

  return (
    <div className="py-2.5 sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <nav className="w-[90%] mx-auto grid grid-cols-3 items-center py-4 ">
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-black rounded-md p-1.5">
            <Cpu className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <span className="text-[22px] font-bold tracking-tight">TechMart</span>
        </Link>

        {/* Center — Nav Items */}
        <ul className="hidden md:flex justify-center items-center gap-3">
          {navItems.map((item) => (
            <li key={item.name}>
              <Button
                variant="ghost"
                className={pathName === item.href ? "bg-black text-white" : ""}
              >
                <Link href={item.href}>{item.name}</Link>
              </Button>
            </li>
          ))}
        </ul>

        {/* Right — Actions */}
        <div className="hidden md:flex gap-4 items-center justify-end">
          {session.status == "loading" ? (
            <>
              <Spinner /> <span> Loading... </span>
            </>
          ) : session.status == "authenticated" ? (
            <>
              <span className="text-blue-500">
                Hi, <Link href="/user" className="hover:underline cursor-pointer">
                  {session.data.user?.name}
                </Link>
              </span>

              <Button
                variant={"outline"}
                className="cursor-pointer"
                onClick={() => signOut()}
              >
                <LogOut />
              </Button>
            </>
          ) : (
            ""
          )}

          {session.status == "unauthenticated" && (
            <Button variant={"outline"} className="cursor-pointer">
              <Link href={"/auth/login"}>
                <LogIn />
              </Link>
            </Button>
          )}

          {session.status == "authenticated" && (
            <>
              <Link href="/wishlist">
                <Button variant={"outline"} className="cursor-pointer">
                  <Heart />
                </Button>
              </Link>
              <Link href="/cart">
                <Button variant={"outline"} className="cursor-pointer">
                  <ShoppingCart />
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden flex justify-end col-start-3">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button className="p-2 rounded-md bg-white shadow">
                <Menu className="w-6 h-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="p-4 flex flex-col gap-4">
              <SheetHeader>
                <SheetTitle className="sr-only">
                  Mobile Navigation Menu
                </SheetTitle>
              </SheetHeader>

              {session.status == "unauthenticated" && (
                <Link href={"/auth/login"} onClick={() => setOpen(false)}>
                  <span className="text-blue-500 text-lg mb-5">
                    Sign in
                  </span>
                </Link>
              )}

              {session.status == "loading" ? (
                <>
                  <Spinner /> <span> Loading... </span>
                </>
              ) : session.status == "authenticated" ? (
                <>
                  <span className="text-blue-500 text-lg mx-auto mb-5">
                    Hi, {session.data.user?.name}
                  </span>

                  <button onClick={() => signOut()}>
                    <span className="text-red-500 text-lg cursor-pointer"> 
                      Logout
                    </span>
                  </button>
                </>
              ) : (
                ""
              )}

              <Link
                href="/products"
                className="text-lg flex items-center ps-1 font-medium me-auto rounded hover:bg-black hover:text-white hover:translate-x-1.5 h-10 duration-200 w-full "
                onClick={() => setOpen(false)}
              >
                Products
              </Link>

              <Link
                href="/brands"
                className="text-lg flex items-center ps-1 font-medium me-auto rounded hover:bg-black hover:text-white hover:translate-x-1.5 h-10 duration-200 w-full "
                onClick={() => setOpen(false)}
              >
                Brands
              </Link>

              <Link
                href="/categories"
                className="text-lg flex items-center ps-1 font-medium me-auto rounded hover:bg-black hover:text-white hover:translate-x-1.5 h-10 duration-200 w-full "
                onClick={() => setOpen(false)}
              >
                Categories
              </Link>

              {session.status == "authenticated" && (
                <>
                  <Link
                    href="/wishlist"
                    className="text-lg flex items-center ps-1 font-medium me-auto rounded hover:bg-black hover:text-white hover:translate-x-1.5 h-10 duration-200 w-full "
                    onClick={() => setOpen(false)}
                  >
                    WishList
                  </Link>

                  <Link
                    href="/cart"
                    className="text-lg flex items-center ps-1 font-medium me-auto rounded hover:bg-black hover:text-white hover:translate-x-1.5 h-10 duration-200 w-full "
                    onClick={() => setOpen(false)}
                  >
                    MyCart
                  </Link>

                  <Link onClick={() => setOpen(false)} href="/user" className="text-lg flex items-center ps-1 font-medium me-auto rounded hover:bg-black hover:text-white hover:translate-x-1.5 h-10 duration-200 w-full ">
                    My Account
                  </Link>
                </>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </div>
  );
}
