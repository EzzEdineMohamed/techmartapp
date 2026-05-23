import { Brand } from "./Brand";
import { Category } from "./Category";
import { SubCategory } from "./SubCategory";

export interface CartResponse {
  status: string;
  message: string;
  numOfCartItems: number;
  cartId: string;
  data: CartData;
}

export interface CartData {
  _id: string;
  cartOwner: string;
  products: CartProduct[];

  createdAt: string;
  updatedAt: string;

  __v: number;
  totalCartPrice: number;
}

export interface CartProduct {
  count: number;
  _id: string;
  product: CartProductDetails;
  price: number;
}

export interface CartProductDetails {
  subcategory: SubCategory[];

  _id: string;
  title: string;
  slug: string;

  quantity: number;
  imageCover: string;

  category: Category;
  brand: Brand;

  ratingsAverage: number;

  id: string;
}

