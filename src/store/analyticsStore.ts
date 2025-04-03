import { create } from "zustand";
import { produce } from "immer";
import { TItem } from "../types/general";
import { TAnalytics } from "../types/analytics";
import { fetchAnalyticsApi } from "../api/analyticsApi";

type TStates = {
  analytics: TItem<Partial<TAnalytics>>;
};
type TActions = {
  loadAnalytics: () => Promise<void>;
};

export const useAnalyticsStore = create<TStates & TActions>((set) => ({
  analytics: {
    data: {},
    isLoading: true,
    isError: false,
    hasMore: true,
  },
  customerAnalytics: {
    data: {},
    isLoading: true,
    isError: false,
    hasMore: true,
  },
  orderAnalytics: { data: {}, isLoading: true, isError: false, hasMore: true },

  loadAnalytics: async () => {
    try {
      const data = await fetchAnalyticsApi();
      set(
        produce((state: TStates) => {
          state.analytics = {
            data,
            isLoading: false,
            isError: false,
          };
        })
      );
    } catch (error: any) {
      console.log(error);
      set(
        produce((state: TStates) => {
          state.analytics = {
            data: {},
            isLoading: false,
            isError: true,
          };
        })
      );
    }
  },
}));
