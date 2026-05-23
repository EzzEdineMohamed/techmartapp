import { User } from "./User";

export interface Review {
  _id: string;
  review: string;
  rating: number;
  product: string;
  user: User;

  createdAt: string;
  updatedAt: string;
  __v: number;
}