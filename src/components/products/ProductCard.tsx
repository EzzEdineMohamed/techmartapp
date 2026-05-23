import { Product } from "@/interfaces/Product";
import Link from "next/link";
import { AddToCartBtn } from "@/components";
import { addProductToCart, addProductToWishList } from "@/lib/productUtils";
import AddToWishListBtn from "./AddToWishListBtn";
import { formatPrice } from "@/lib/utils";
import Image from "next/image";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="relative group w-full bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col">
      {/* Product Image */}
      <div className="relative">
        <Image
          width={400}
          height={400}
          src={product.imageCover}
          alt={product.title}
          className="w-full h-64 object-contain group-hover:scale-105 transition-transform duration-300"
        />
        {product.sold > 1000 && (
          <span className="absolute top-3 left-3 text-xs px-2 py-1 rounded-md text-black bg-yellow-300 font-semibold">
            popular
          </span>
        )}
      </div>

      {/* Product Content */}
      <div className="p-4 flex flex-col flex-1"> {/* ← flex-1 علشان يملا المساحة */}
        
        {/* Title */}
        <h2 className="text-lg font-semibold text-gray-800 line-clamp-2">
          <Link href={`/products/${product._id}`}>{product.title}</Link>
        </h2>

        {/* Category */}
        <p className="text-xs text-muted-foreground mt-1">
          <Link href={`/categories/${product.category._id}`} className="hover:text-primary hover:underline transition-colors">
            {product.category.name}
          </Link>
        </p>

        {/* Brand */}
        <p className="text-sm text-black hover:underline mt-1">
          <Link href={`/brands/${product.brand._id}`}>
            {product.brand.name}
          </Link>
        </p>

        {/* Wishlist */}
        <div className="absolute top-3 right-3 text-red-500 rounded-full shadow-md w-10 h-10 flex items-center justify-center opacity-0 group-hover:opacity-100 duration-200">
          <AddToWishListBtn addProductToWishList={addProductToWishList} productId={product._id} />
        </div>

        {/* Prices */}
        <div className="flex justify-between items-center gap-2 mt-auto pt-3"> {/* ← mt-auto بيدفعه للأسفل */}
          <span className="text-xl font-bold text-black">
            {formatPrice(product.price)}
          </span>
          <span className="text-xs text-muted-foreground">
            {product.sold > 1200 ? "1000+" : product.sold}
          </span>
        </div>

        {/* AddToCart Button */}
        <div className="bg-black rounded-lg mt-2">
          <AddToCartBtn addProductToCart={addProductToCart} productId={product._id} />
        </div>

      </div>
    </div>
  );
}
