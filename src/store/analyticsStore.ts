import { create } from "zustand";
import { produce } from "immer";
import { TItem } from "../types/general";
import {
  TCustomerAnalytics,
  TOrderAnalytics,
  TProductAnalytics,
} from "../types/analytics";
import {
  fetchCustomerAnalyticsApi,
  fetchOrderAnalyticsApi,
  fetchProductAnalyticsApi,
} from "../api/analyticsApi";

type TStates = {
  productAnalytics: TItem<TProductAnalytics[]>;
  customerAnalytics: TItem<TCustomerAnalytics>;
  orderAnalytics: TItem<TOrderAnalytics>;
};
type TActions = {
  // setProductAnalytics: (categories: TItem<TProductAnalytics>) => void;
  // setCustomerAnalytics: (categories: TItem<TCustomerAnalytics>) => void;
  // setOrderAnalytics: (categories: TItem<TOrderAnalytics>) => void;

  loadProductAnalytics: () => Promise<void>;
  loadOrderAnalytics: () => Promise<void>;
  loadCustomerAnalytics: () => Promise<void>;
};

export const useAnalyticsStore = create<TStates & TActions>((set) => ({
  productAnalytics: {
    data: [],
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

  loadProductAnalytics: async () => {
    try {
      const data = await fetchProductAnalyticsApi();
      set(
        produce((state: TStates) => {
          state.productAnalytics = {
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
          state.productAnalytics = {
            data: [],
            isLoading: false,
            isError: true,
          };
        })
      );
    }
  },
  loadCustomerAnalytics: async () => {
    try {
      const data = await fetchCustomerAnalyticsApi();
      set(
        produce((state: TStates) => {
          state.customerAnalytics = {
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
          state.customerAnalytics = {
            data: {},
            isLoading: false,
            isError: true,
          };
        })
      );
    }
  },
  loadOrderAnalytics: async () => {
    try {
      const data = await fetchOrderAnalyticsApi();
      set(
        produce((state: TStates) => {
          state.orderAnalytics = {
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
          state.orderAnalytics = {
            data: {},
            isLoading: false,
            isError: true,
          };
        })
      );
    }
  },
}));
