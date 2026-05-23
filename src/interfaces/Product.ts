import { Brand } from "./Brand";
import { Category } from "./Category";
import { Review } from "./Review";
import { SubCategory } from "./SubCategory";

export interface Product {
  id: string;
  _id: string;
  title: string;
  slug: string;
  description: string;
  quantity: number;
  price: number;
  sold: number;
  images: string[];
  imageCover: string;

  category: Category;
  brand: Brand;
  subcategory: SubCategory[];

  ratingsAverage: number;
  ratingsQuantity: number;

  reviews: Review[];

  createdAt: string;
  updatedAt: string;
  __v: number;
}








