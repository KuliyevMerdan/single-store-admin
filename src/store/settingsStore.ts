import { create } from "zustand";
import { produce } from "immer";
import { TBotSettings, TOrderSettings } from "../types/settings";
import { TItem } from "../types/general";
import { fetchBotSettings, fetchOrderSettings } from "../api/settingsApi";

type TStates = {
  orderSettingsSendInfo: TOrderSettings;
  orderSettingsData: TItem<TOrderSettings>;

  botSettingsSendInfo: TBotSettings;
  botSettingsData: TItem<TBotSettings>;
};
type TActions = {
  setOrderSettingsSendInfo: (orderSettings: TOrderSettings) => void;
  setOrderSettingsData: (orderSettings: TItem<TOrderSettings>) => void;
  loadOrderSettings: (offset?: number, searchValue?: string) => void;

  setBotSettingsSendInfo: (orderSettings: TBotSettings) => void;
  setBotSettingsData: (orderSettings: TItem<TBotSettings>) => void;
  loadBotSettings: (offset?: number, searchValue?: string) => void;
};

const initialOrderSettingsData = {
  message: "",
  minOrderPrice: 0,
};
const initialBotSettingsData = {
  greetingMessage: "",
  image: "",
};

export const useSettingStore = create<TStates & TActions>((set) => ({
  orderSettingsSendInfo: initialOrderSettingsData,
  orderSettingsData: { data: {}, isLoading: true, isError: false },
  setOrderSettingsData: (orderSettingsData) =>
    set(
      produce((state: TStates) => {
        state.orderSettingsData = orderSettingsData;
      })
    ),
  setOrderSettingsSendInfo: (orderSettingsSendInfo) =>
    set(
      produce((state: TStates) => {
        state.orderSettingsSendInfo = orderSettingsSendInfo;
      })
    ),

  loadOrderSettings: async () => {
    try {
      const data = await fetchOrderSettings();

      set(
        produce((state: TStates) => {
          state.orderSettingsData = {
            data: data,
            isLoading: false,
            isError: false,
          };
          state.orderSettingsSendInfo = data;
        })
      );
    } catch (error: any) {
      console.log(error);
      set(
        produce((state: TStates) => {
          state.orderSettingsData = {
            data: {},
            isLoading: false,
            isError: true,
          };
        })
      );
    }
  },
  botSettingsSendInfo: initialBotSettingsData,
  botSettingsData: { data: {}, isLoading: true, isError: false },
  setBotSettingsData: (botSettingsData) =>
    set(
      produce((state: TStates) => {
        state.botSettingsData = botSettingsData;
      })
    ),
  setBotSettingsSendInfo: (botSettingsSendInfo) => {
    set(
      produce((state: TStates) => {
        state.botSettingsSendInfo = botSettingsSendInfo;
      })
    );
  },

  loadBotSettings: async () => {
    try {
      const data = await fetchBotSettings();
      set(
        produce((state: TStates) => {
          const tempSetInfo = {
            ...data,
            image: {
              serverImage: data?.imageUrl,
            },
          };
          state.botSettingsData = {
            data: tempSetInfo,
            isLoading: false,
            isError: false,
          };
          state.botSettingsSendInfo = tempSetInfo;
        })
      );
    } catch (error: any) {
      console.log(error);
      set(
        produce((state: TStates) => {
          state.botSettingsData = {
            data: {},
            isLoading: false,
            isError: true,
          };
        })
      );
    }
  },
}));
