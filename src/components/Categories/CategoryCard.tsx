import { Category } from "@/interfaces";
import Link from "next/link";

type CategoryCardProps = {
  category : Category ;
};

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/categories/${category._id}`}
      className="relative overflow-hidden rounded-xl group cursor-pointer"
    >
      {/* Image */}
      <img
        src={category.image}
        alt={category.name}
        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/55 transition-all duration-300" />

      {/* Name */}
      <div className="absolute inset-0 flex items-center justify-center">
        <p className="text-white text-lg font-semibold text-center px-2">
          {category.name}
        </p>
      </div>
    </Link>
  );
}