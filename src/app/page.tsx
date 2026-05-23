import { Button } from "@/components/ui/button";
import {
  Laptop,
  Shirt,
  Smartphone,
  Home,
  BookOpen,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

const categories = [
  { name: "Electronics", icon: Laptop, href: "/categories" },
  { name: "Men's fashion", icon: Shirt, href: "/categories" },
  { name: "Women's fashion", icon: Sparkles, href: "/categories" },
  { name: "Mobiles", icon: Smartphone, href: "/categories" },
  { name: "Home", icon: Home, href: "/categories" },
  { name: "Books", icon: BookOpen, href: "/categories" },
];

const brands = ["Sony","Adidas",  "DeFacto","Jack & Jones",  "Dell",  "Apple",  "Samsung",];

const stats = [{ num: "50+", label: "Products" },{ num: "40+", label: "Brands" },{ num: "10", label: "Categories" },];


export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="py-20 px-4 text-center border-b">
        <span className="inline-block text-xs border rounded-full px-4 py-1 text-muted-foreground mb-6">
          New arrivals every week
        </span>
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-semibold max-w-xl mx-auto leading-tight mb-5">
          Everything you need, delivered to you
        </h1>
        <p className="text-muted-foreground max-w-md mx-auto mb-8 leading-relaxed">
          Shop from thousands of products across all categories with fast
          delivery and easy returns.
        </p>
        <div className="flex gap-3 justify-center flex-wrap">
          <Button asChild>
            <Link href="/products">Shop now</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/categories">Browse categories</Link>
          </Button>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-1 sm:grid-cols-3 border-b">
        {stats.map((stat, i) => (
          <div key={i} className="py-8 text-center border-b sm:border-b-0 sm:border-r last:border-0">
            <p className="text-3xl font-semibold mb-1">{stat.num}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* Categories */}
      <section className="w-[90%] mx-auto py-12 border-b">
        <div className="flex justify-between items-baseline mb-6">
          <h2 className="text-xl font-semibold">Categories</h2>
          <Link
            href="/categories"
            className="text-sm text-muted-foreground hover:text-black transition-colors"
          >
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              className="flex flex-col items-center gap-2 border rounded-xl p-4 text-center hover:border-black transition-colors group"
            >
              <cat.icon className="w-6 h-6 text-muted-foreground group-hover:text-black transition-colors" />
              <span className="text-sm font-medium">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Brands */}
      <section className="w-[90%] mx-auto py-12 border-b">
        <div className="flex justify-between items-baseline mb-6">
          <h2 className="text-xl font-semibold">Top brands</h2>
          <Link
            href="/brands"
            className="text-sm text-muted-foreground hover:text-black transition-colors"
          >
            View all →
          </Link>
        </div>
        <div className="flex flex-wrap gap-2">
          {brands.map((brand) => (
            <Link
              key={brand}
              href="/brands"
              className="border rounded-full px-4 py-1.5 text-sm hover:border-black transition-colors whitespace-nowrap"
            >
              {brand}
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center bg-gray-50">
        <h2 className="text-2xl font-semibold mb-3">
          Ready to start shopping?
        </h2>
        <p className="text-muted-foreground mb-6">
          Thousands of products waiting for you.
        </p>
        <Button asChild>
          <Link href="/products">Shop now</Link>
        </Button>
      </section>
    </div>
  );
}