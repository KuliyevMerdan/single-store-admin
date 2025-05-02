import { message } from "antd";
import api from "../plugins/axios";
import { useShopStaticStore } from "../store/shopStore";
import i18n from "../plugins/reactI18n";
import { TWorkingHour } from "../types/shop";

export async function fetchShopDataApi() {
  try {
    const response = await api.get(`/shops`);
    if (!response.status?.toString()?.startsWith("2")) {
      return { error: "HTTP_ERROR", status: response.status };
    }
    const data = response?.data;
    if (!data || !data.id) {
      return { error: "INVALID_DATA" };
    }

    return data;
  } catch (error) {
    console.log(error);
    // return { error: "FETCH_ERROR" };
  }
}
export const createShop = async (formData: any) => {
  const response = await api.post(`/shops`, formData);
  if (!response.status?.toString()?.startsWith("2")) {
    return "error";
  } else {
    return response?.data;
  }
};
export const postWorkingHours = async (workingHours: any) => {
  const response = await api.post(`/workingHours`, workingHours);
  if (!response.status?.toString()?.startsWith("2")) {
    return "error";
  } else {
    return response?.data;
  }
};
export const updateWorkingHour = async (sendObj: TWorkingHour, id: number) => {
  const response = await api.patch(`/workingHours/${id}`, sendObj);
  if (!response.status?.toString()?.startsWith("2")) {
    return "error";
  } else {
    return response?.data;
  }
};
export const updateShop = async (formData: any) => {
  const shopId = useShopStaticStore.getState()?.shopData?.data?.id;
  const response = await api.patch(`/shops/${shopId}`, formData);
  if (!response.status?.toString()?.startsWith("2")) {
    message.error(i18n.t("SomethingWentWrong"));
    throw new Error(`Error updating shop: ${response.statusText}`);
  }
  return response?.data;
};

export const deleteShop = async (successCb: any) => {
  const shopId = useShopStaticStore.getState()?.shopData?.data?.id;

  try {
    const response = await api.delete(`/shops/${shopId}`);

    if (response.status?.toString()?.startsWith("2")) {
      successCb();
    } else {
      console.log(response);
    }
  } catch (error) {
    message.error(i18n.t("SomethingWentWrong"));
    console.error("Network error:", error);
  }
};
export const deleteWorkingHour = async (id: number) => {
  try {
    const response = await api.delete(`/workingHours/${id}`);

    if (response.status?.toString()?.startsWith("2")) {
      console.log("deleted");
    } else {
      console.log(response);
    }
    return response;
  } catch (error) {
    message.error(i18n.t("SomethingWentWrong"));
    console.error("Network error:", error);
    return "error";
  }
};

export type TSHopParams = {
  keyword: string | null;
  statusId: number | null;
}

export const fetchShops = async (pageParam: number, params: TSHopParams) => {
  const pageLimit = 10;
  try {
    const response = await api.get(`/shops/all`, {
      params: {
        offset: (pageParam-1)*pageLimit,
        limit: pageLimit,
        keyword: params.keyword,
        status: params.statusId,
      },
    });
    return response?.data;
  } catch (error) {
    message.error(i18n.t("SomethingWentWrong"));
    console.error("Network error:", error);
  }
};


export const fetchShopStatuses = async () => {
  try {
    const response = await api.get(`/shops/statuses`);
    return response?.data;
  } catch (error) {
    message.error(i18n.t("SomethingWentWrong"));
    console.error("Network error:", error);
  }
}

export const updateShopStatus = async (shopId: number, statusId: number) => {
  try {
    const response = await api.patch(`/shops/${shopId}/status`, { 
      statusId: statusId
    });
    return response?.data;
  } catch (error) {
    message.error(i18n.t("SomethingWentWrong"));
    console.error("Network error:", error);
  }
};

export const fetchShopInfoById = async (shopId: number) => {
  try {
      const response = await api.get(`/shops/info/${shopId}`);
      return response.data;
  }
  catch (error) { 
      console.error('Shop info failed:', error);
      throw error;
  }
}