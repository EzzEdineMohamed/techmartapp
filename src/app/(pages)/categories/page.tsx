import { CategoryCard } from "@/components";
import { Category } from "@/interfaces";

async function getAllCategories(): Promise<Category[]> {
  const res = await fetch(
    "https://ecommerce.routemisr.com/api/v1/categories"
  ).then((res) => res.json());
  return res.data;
}

export default async function CategoriesPage() {
  const categories = await getAllCategories();

  return (
    <div className="w-[90%] mx-auto py-10 min-h-screen">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold">Categories</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Browse products by category
        </p>
      </div>

      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        {categories.map((category) => (
          <CategoryCard key={category._id} category={category} />
        ))}
      </div>
    </div>
  );
}