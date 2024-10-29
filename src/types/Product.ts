import { TImage } from "./general";

export type TProduct = {
  id?: number;
  name?: string;
  price?: number;
  discount?: number;
  description?: string;
  publishStatus?: boolean;
  saleStatus?: boolean;
  categoryId?: any;
  code?: string;
  stock?: number;
  image?: TImage;
  imageUrl?: string;
  categoryName?: string;
};

export type TProducts = {
  data: TProduct[];
  isLoading: boolean;
  isError: boolean;
  total?: number;
  hasMore?: boolean;
};
