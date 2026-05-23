import { getToken } from "next-auth/jwt";
import { headers, cookies } from "next/headers";
import { User, ShoppingBag, Heart, LogOut, ChevronRight, Settings } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function UserPage() {
  const token = await getToken({
    req: {
      headers: Object.fromEntries((await headers()).entries()),
      cookies: Object.fromEntries(
        (await cookies()).getAll().map((c) => [c.name, c.value])
      ),
    } as any,
  });

  const userName = token?.name as string;
  const userEmail = token?.email as string;
  const userRole = token?.role as string;
  const userId = token?.userId as string;

  const quickLinks = [
    {
      label: "My Orders",
      href: "/allorders",
      icon: ShoppingBag,
      description: "View your order history",
    },
    {
      label: "My Wishlist",
      href: "/wishlist",
      icon: Heart,
      description: "Products you saved",
    },
    {
      label: "Account Settings",
      href: "/user/settings",
      icon: Settings,
      description: "Update your info and password",
    },
  ];

  return (
    <div className="w-[90%] max-w-2xl mx-auto py-10 min-h-screen">

      {/* User Info Card */}
      <div className="border rounded-xl p-6 bg-white mb-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
            <User className="w-7 h-7 text-muted-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-semibold">{userName}</h1>
            <p className="text-sm text-muted-foreground">{userEmail}</p>
            <span className="text-xs border rounded-full px-2 py-0.5 mt-1 inline-block capitalize">
              {userRole}
            </span>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="border rounded-xl bg-white overflow-hidden mb-6">
        {quickLinks.map((link, index) => (
          <Link
            key={link.label}
            href={link.href}
            className={`flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors
              ${index !== quickLinks.length - 1 ? "border-b" : ""}
            `}
          >
            <div className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center shrink-0">
              <link.icon className="w-4 h-4 text-muted-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium">{link.label}</p>
              <p className="text-xs text-muted-foreground">{link.description}</p>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
          </Link>
        ))}
      </div>

      {/* Sign Out */}
      <div className="border rounded-xl bg-white overflow-hidden">
        <form
          action={async () => {
            "use server";
            const { signOut } = await import("next-auth/react");
          }}
        >
          <Link
            href="/api/auth/signout"
            className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors text-red-500"
          >
            <div className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center shrink-0">
              <LogOut className="w-4 h-4 text-red-500" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">Sign out</p>
              <p className="text-xs text-red-400">Log out of your account</p>
            </div>
            <ChevronRight className="w-4 h-4 shrink-0" />
          </Link>
        </form>
      </div>

    </div>
  );
}