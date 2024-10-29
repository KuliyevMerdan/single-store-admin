import api from "../plugins/axios";
import { useGeneralStore } from "../store/generalStore";
import { useOrdersStore } from "../store/orderStore";
import { useShopStaticStore } from "../store/shopStore";

export const fetchOrderList = async (offset: number, keyword?: string) => {
  const shopId = useShopStaticStore?.getState()?.shopData?.data?.id;
  const selectedSegment = useOrdersStore?.getState()?.selectedSegment;

  const response = await api.get(`/order/list/${shopId}`, {
    params: { keyword, offset, limit: 10, status: selectedSegment },
  });
  if (!response.status?.toString()?.startsWith("2")) {
    throw new Error(`Error fetching products: ${response.statusText}`);
  }
  return response?.data;
};
export const fetchOrderData = async (orderId: string) => {
  const response = await api.get(`/order/${orderId}`);
  if (!response.status?.toString()?.startsWith("2")) {
    throw new Error(
      `Error fetching order getlist item: ${response.statusText}`
    );
  }
  return response?.data;
};

const setIsButtonLoading = useGeneralStore.getState().setIsButtonLoading;

export const handleStatusChange = async (
  orderId: number,
  status: string,
  buttonValue: string,
  handleSuccess: () => void
) => {
  setIsButtonLoading({ [buttonValue]: true });

  const response = await api.patch(`/order/${status}/${orderId}`);
  if (!response.status?.toString()?.startsWith("2")) {
    setIsButtonLoading({ [buttonValue]: false });

    throw new Error(`Error updating cart: ${response.statusText}`);
  }
  setIsButtonLoading({ [buttonValue]: false });
  handleSuccess();
  return response?.data;
};
