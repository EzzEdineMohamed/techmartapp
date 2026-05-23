import { ProductCard } from "@/components";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Product } from "@/interfaces/Product";
import {
  BetweenHorizontalStart,
  LayoutGrid,
} from "lucide-react";
import Link from "next/link";

type ProductsPageProps = {
  searchParams: Promise<{
    page?: string;
  }>;
};

export default async function Products({searchParams}: ProductsPageProps) {

  const currentPage = Number((await searchParams).page) || 1;

  async function getProducts(page: number) {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/products?page=${page}&limit=12`
    );

    const data = await res.json();

    return data;
  }

  const productsResponse = await getProducts(currentPage);

  const products: Product[] = productsResponse.data;

  const totalPages = productsResponse.metadata.numberOfPages;

  return (
    <div className="my-10 w-[90%] mx-auto px-4 min-h-screen">
      <h1 className="text-2xl font-bold mb-5">
        Products
      </h1>

      <p className="text-gray-500">
        Discover amazing products from our collection
      </p>

     

      {/* Products */}
<div className="grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-2 gap-4 items-stretch my-8">
  {products.map((product) => (
    <ProductCard key={product._id} product={product} />
  ))}
</div>

      {/* Pagination feature */}
      <div className="flex justify-center gap-2 mt-10">
        {
        Array.from({ length : totalPages }).map( (_, index) => {
            const page = index + 1;
            return (
              <Link
                key={page}
                href={`/products?page=${page}`}
                className={`w-10 h-10 rounded-md border flex items-center justify-center transition-all
                  
                  ${
                    currentPage === page
                      ? "bg-black text-white border-black"
                      : "bg-white text-black border-gray-300 hover:border-black"
                  }
                `}
              >
                {page}
              </Link>
            );
          }
        )
        }
      </div>
    </div>
  );
}