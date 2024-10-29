import api from "../plugins/axios";
import { useShopStaticStore } from "../store/shopStore";

const shopId = useShopStaticStore?.getState()?.shopData?.data?.id;

export const fetchProductAnalyticsApi = async () => {
  const response = await api.get(`/analytics/products/${shopId}`);
  if (response.status?.toString()?.startsWith("2")) {
    return response?.data;
  }
};

export const fetchOrderAnalyticsApi = async () => {
  const response = await api.get(`/analytics/orders/${shopId}`);
  if (response.status?.toString()?.startsWith("2")) {
    return response?.data;
  }
};

export const fetchCustomerAnalyticsApi = async () => {
  const response = await api.get(`/analytics/customers/${shopId}`);
  if (response.status?.toString()?.startsWith("2")) {
    return response?.data;
  }
};
