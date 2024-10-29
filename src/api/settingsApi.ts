import api from "../plugins/axios";
import { useSettingStore } from "../store/settingsStore";
import { useShopStaticStore } from "../store/shopStore";

const shopId = useShopStaticStore?.getState()?.shopData?.data?.id;
export const fetchOrderSettings = async () => {
  const response = await api.get<any>(`/settings/order`);
  if (!response.status?.toString()?.startsWith("2")) {
    throw new Error(`Error while getting category: ${response.statusText}`);
  }
  return response?.data;
};

export const saveOrderSettingsApi = async (cb: any) => {
  const orderSettingsSendInfo =
    useSettingStore?.getState()?.orderSettingsSendInfo;

  const response = await api.patch(`/settings/order/${shopId}`, {
    ...orderSettingsSendInfo,
    shopId,
  });
  if (response.status?.toString()?.startsWith("2")) {
    cb();
  } else {
    console.log(response);
  }
};
export const fetchBotSettings = async () => {
  const response = await api.get<any>(`/settings/bot`);
  if (!response.status?.toString()?.startsWith("2")) {
    throw new Error(`Error while getting category: ${response.statusText}`);
  }
  return response?.data;
};

export const saveBotSettingsApi = async (cb: any) => {
  const botSettingsSendInfo = useSettingStore?.getState()?.botSettingsSendInfo;

  const response = await api.post(`/settings/bot`, {
    ...botSettingsSendInfo,
    shopId,
  });
  if (response.status?.toString()?.startsWith("2")) {
    cb();
  } else {
    console.log(response);
  }
};
