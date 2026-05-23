import { Brand } from "@/interfaces";
import Link from "next/link";

type BrandCardProps = {
  brand : Brand ;
};

export function BrandCard({ brand }: BrandCardProps) {
  return (
    <Link
      href={`/brands/${brand._id}`}
      className="flex flex-col items-center justify-center gap-3 p-5 bg-white border rounded-xl hover:shadow-md hover:border-black transition-all duration-200 group"
    >
      <div className="w-20 h-20 flex items-center justify-center">
        <img
          src={brand.image}
          alt={brand.name}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200"
        />
      </div>
      <p className="text-sm font-medium text-center">{brand.name}</p>
    </Link>
  );
}