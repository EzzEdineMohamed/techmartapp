import { Brand } from "./Brand";
import { Category } from "./Category";
import { SubCategory } from "./SubCategory";

export interface WishlistResponse {
  status: string;
  count: number;
  data: WishlistProduct[];
}

export interface WishlistProduct {
  sold: number;
  images: string[];
  subcategory: SubCategory[];
  ratingsQuantity: number;
  _id: string;
  title: string;
  slug: string;
  description: string;
  quantity: number;
  price: number;
  priceAfterDiscount?: number;
  imageCover: string;
  category: Category;
  brand: Brand;
  ratingsAverage: number;
  createdAt: string;
  updatedAt: string;
  __v: number;
  id: string;
  availableColors?: string[];
}
