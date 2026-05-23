"use client";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";

const registerSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  rePassword: z.string(),
  phone: z.string().regex(/^01[0125][0-9]{8}$/, "Invalid Egyptian phone number"),
}).refine((data) => data.password === data.rePassword, {
  message: "Passwords don't match",
  path: ["rePassword"],
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function Register() {
  const router = useRouter();

  const {register,handleSubmit, formState: { errors, isSubmitting },} = useForm<RegisterFormValues>({

    resolver: zodResolver(registerSchema),
  });

  async function onSubmit(values: RegisterFormValues) {
    const response = await fetch(
      "https://ecommerce.routemisr.com/api/v1/auth/signup",
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(values),
      }
    ).then((res) => res.json());

    if (response.message === "success") {
      toast.success("Account created successfully");
      router.push("/auth/login");
    } else {
      toast.error(response.message || "Something went wrong");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-sm border rounded-xl p-6 bg-white shadow-sm">
        <h1 className="text-2xl font-semibold mb-1">Create account</h1>
        <p className="text-sm text-muted-foreground mb-6">
          Fill in your details to get started
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">

          {/* Name */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className="text-sm font-medium">Name</label>
            <input
              id="name"
              type="text"
              {...register("name")}
              placeholder="John Doe"
              className="border rounded-lg px-3 h-9 text-sm outline-none focus:border-black transition-colors"
            />
            {errors.name && (
              <p className="text-xs text-red-500">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-sm font-medium">Email</label>
            <input
              id="email"
              type="email"
              {...register("email")}
              placeholder="you@example.com"
              className="border rounded-lg px-3 h-9 text-sm outline-none focus:border-black transition-colors"
            />
            {errors.email && (
              <p className="text-xs text-red-500">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="text-sm font-medium">Password</label>
            <input
              id="password"
              type="password"
              {...register("password")}
              placeholder="••••••••"
              className="border rounded-lg px-3 h-9 text-sm outline-none focus:border-black transition-colors"
            />
            {errors.password && (
              <p className="text-xs text-red-500">{errors.password.message}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="rePassword" className="text-sm font-medium">Confirm Password</label>
            <input
              id="rePassword"
              type="password"
              {...register("rePassword")}
              placeholder="••••••••"
              className="border rounded-lg px-3 h-9 text-sm outline-none focus:border-black transition-colors"
            />
            {errors.rePassword && (
              <p className="text-xs text-red-500">{errors.rePassword.message}</p>
            )}
          </div>

          {/* Phone */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="phone" className="text-sm font-medium">Phone</label>
            <input
              id="phone"
              type="tel"
              {...register("phone")}
              placeholder="01xxxxxxxxx"
              className="border rounded-lg px-3 h-9 text-sm outline-none focus:border-black transition-colors"
            />
            {errors.phone && (
              <p className="text-xs text-red-500">{errors.phone.message}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="h-9 bg-black text-white rounded-lg text-sm font-medium hover:bg-black/80 transition-colors mt-2 disabled:opacity-50"
          >
            {isSubmitting ? <> <Spinner/> "Creating account..." </>  : "Create account"}
          </button>

        </form>
      </div>
    </div>
  );
}