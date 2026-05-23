"use client";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

export default function Login() {
  const form = useForm();
  const router = useRouter();
  const [IsLoading, setIsLoading] = useState(false);

  async function onSubmit(values: any) {
    setIsLoading(true);
    const response = await signIn("credentials", {
      email: values.email,
      password: values.password,
      redirect: false,
    });
    setIsLoading(false);
    if (response?.ok) {
     toast.success("sign in sucsessfully")
      router.push("/");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-sm border rounded-xl p-6 bg-white shadow-sm">
        <h1 className="text-2xl font-semibold mb-1">Sign in</h1>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-4 mt-3"
        >
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              type="email"
              {...form.register("email")} 
              placeholder="you@example.com"
              className="border rounded-lg px-3 h-9 text-sm outline-none focus:border-black transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="text-sm font-medium">
              Password
            </label>
            <input
              id="password"
              type="password"
              {...form.register("password")}
              placeholder="••••••••"
              className="border rounded-lg px-3 h-9 text-sm outline-none focus:border-black transition-colors"
            />
          </div>

          <Button
            type="submit"
            disabled={IsLoading}
            className="h-9 cursor-pointer bg-black text-white rounded-lg text-sm font-medium hover:bg-black/80 transition-colors mt-2"
          >
            {IsLoading ? (
              <>
                <Spinner /> Loading...
              </>
            ) : (
              "Sign in"
            )}
          </Button>
        </form>
         <p className="text-sm text-muted-foreground mt-4 text-center">
          Don't have an account?{" "}
          <Link
            href="/auth/rigister"
            className="text-primary underline-offset-4 hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
