import { Brand } from "./Brand";

export interface BrandsMetadata {
  currentPage: number;
  numberOfPages: number;
  limit: number;
  nextPage?: number;
}

export interface BrandsResponse {
  results: number;
  metadata: BrandsMetadata;
  data: Brand[];
}