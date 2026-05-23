import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const formatPrice = (price: number) => {
    // formating price using intl api
    return new Intl.NumberFormat("en-us", {
      style: "currency",
      currency: "egp",
    }).format(price);
  };