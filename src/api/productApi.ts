import api from "../plugins/axios";
// import { useShopStaticStore } from "../store/shopStore";

export async function fetchProducts(
  offset: number,
  searchValue: string,
  categoryId?: string
) {
  // const shopId = useShopStaticStore?.getState()?.shopData?.data?.id;
  // const pageUrl = `/product/list/${shopId}`;
  // const categoryUrl = `/product/getlist/${categoryId}`;

  const response = await api.get("/products", {
    params: {
      offset,
      limit: 15,
      keyword: searchValue,
      categoryIds: categoryId ? [categoryId] : undefined,
    },
  });
  if (response.status?.toString()?.startsWith("2")) {
    return response?.data;
  }
}

export const updateProduct = async (productId: any, formData: any) => {
  const response = await api.patch(`/products/${productId}`, formData);
  if (response.status?.toString()?.startsWith("2")) {
    return response?.data;
  }
};

export const createProduct = async (formData: any) => {
  const response = await api.post(`/products`, formData);
  if (response.status?.toString()?.startsWith("2")) {
    return response?.data;
  }
};

export const deleteProduct = async (
  productId: string | number,
  successCb: any
) => {
  const response = await api.delete(`/products/${productId}`);
  if (response.status?.toString()?.startsWith("2")) {
    successCb();
    return response?.data;
  }
};

export const fetchProductById = async (productId: string | number) => {
  const response = await api.get(`/products/${productId}`);
  if (response.status?.toString()?.startsWith("2")) {
    return response?.data;
  }
};
