import { ProductCard } from "@/components";
import { Category } from "@/interfaces";
import { Product } from "@/interfaces";
import Link from "next/link";

async function getCategoryDetails(categoryId: string): Promise<Category> {
  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/categories/${categoryId}`,
  ).then((res) => res.json());
  return res.data;
}

async function getCategoryProducts(categoryId: string): Promise<Product[]> {
  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/products?category=${categoryId}`,
  ).then((res) => res.json());
  return res.data;
}

type CategoryPageProps = {
  params: Promise<{ categoryId: string }>;
};

export default async function CategoryPage(props: CategoryPageProps) {
  const categoryId = (await props.params).categoryId;
  const [category, products] = await Promise.all([
    getCategoryDetails(categoryId),
    getCategoryProducts(categoryId),
  ]);

  return (
    <div className="w-[90%] mx-auto py-8 min-h-screen">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-5">
        <Link href="/" className="hover:text-black transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link href="/categories" className="hover:text-black transition-colors">
          Categories
        </Link>
        <span>/</span>
        <span className="text-black">{category.name}</span>
      </div>

      {/* Hero */}
      <div className="relative rounded-xl overflow-hidden h-36 mb-8 border">
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center px-6">
          <div>
            <h1 className="text-2xl font-semibold text-white">
              {category.name}
            </h1>
            <p className="text-white/75 text-sm mt-1">
              {products.length} products available
            </p>
          </div>
        </div>
      </div>

      {/* Products */}
      <h2 className="text-lg font-semibold mb-5">Products</h2>

      {products.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <p className="text-lg font-semibold mb-2">No products available</p>
          <p className="text-muted-foreground text-sm">
            This category has no products listed at the moment
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
