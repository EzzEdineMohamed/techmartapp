import { BrandCard } from "@/components";
import { Brand } from "@/interfaces";
import { BrandsResponse } from "@/interfaces/BrandResponse";
import Link from "next/link";

type BrandsPageProps = { searchParams: Promise<{ page?: string; }>;};

export default async function BrandsPage({ searchParams }: BrandsPageProps) {
  const currentPage = Number((await searchParams).page) || 1;

  async function getBrands(page: number): Promise<BrandsResponse> { // ← هنا
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/brands?page=${page}&limit=20`,
    );
    const data = await res.json();
    return data;
  }

  const brandsResponse = await getBrands(currentPage);
  const brands: Brand[] = brandsResponse.data;           
  const totalPages = brandsResponse.metadata.numberOfPages; 

  return (
    <div className="my-10 w-[90%] mx-auto px-4 min-h-screen">
      <h1 className="text-2xl font-bold mb-2">Brands</h1>
      <p className="text-gray-500">Discover our collection of top brands</p>

      <div className="my-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {brands.map((brand) => (
          <BrandCard key={brand._id} brand={brand} />
        ))}
      </div>

      <div className="flex justify-center gap-2 mt-10">
        {Array.from({ length: totalPages }).map((_, index) => {
          const page = index + 1;
          return (
            <Link
              key={page}
              href={`/brands?page=${page}`}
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
        })}
      </div>
    </div>
  );
}