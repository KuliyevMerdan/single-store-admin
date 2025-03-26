import { create } from "zustand";
import { produce } from "immer";
import { TItem } from "../types/general";
import { fetchOrderData, fetchOrderList } from "../api/orderApi";
import { TOrder, TOrdersData } from "../types/Order";

interface TStates {
  selectedSegment: string;
  ordersData: TOrdersData;
  orderData: TItem<TOrder>;
  setSegment: (segment: string) => void;
}

interface TActions {
  fetchOrders: (offset: number, searchValue?: string) => void;
  fetchOrderData: (orderId: string) => void;
}

export const useOrdersStore = create<TStates & TActions>((set, get) => ({
  selectedSegment: localStorage?.getItem("orderSelectedSegment") || "pending",
  ordersData: {},
  orderData: { data: {}, isLoading: true, isError: false },
  setSegment: (segment) =>
    set(
      produce((state: TStates) => {
        state.selectedSegment = segment;
      })
    ),

  fetchOrders: async (offset = 0, searchValue?: string) => {
    const tempOrdersData = { ...get()?.ordersData };
    const selectedSegment = get()?.selectedSegment;
    try {
      set(
        produce((state: TStates) => {
          state.ordersData = {
            ...tempOrdersData,
            [selectedSegment]: {
              ...tempOrdersData?.[selectedSegment],
              isLoading: true,
            },
          };
        })
      );
      const data = await fetchOrderList(offset, searchValue);
      let dataCopy = tempOrdersData?.[selectedSegment]?.data;
      dataCopy = !offset ? data?.orders : dataCopy?.concat(data?.orders);
      tempOrdersData[selectedSegment] = {
        data: dataCopy,
        isLoading: false,
        isError: false,
        hasMore: !!data?.orders?.length && data?.orders?.length % 15 === 0,
      };
      set(
        produce((state: TStates) => {
          state.ordersData = tempOrdersData;
        })
      );
    } catch (error) {
      console.error("Error fetching ordersData:", error);
      set(
        produce((state: TStates) => {
          state.ordersData = {
            ...tempOrdersData,
            [selectedSegment]: {
              ...tempOrdersData?.[selectedSegment],
              isLoading: false,
              isError: true,
            },
          };
        })
      );
    }
  },
  fetchOrderData: async (orderId) => {
    set(
      produce((state: TStates) => {
        state.orderData = { data: {}, isLoading: true, isError: false };
      })
    );
    try {
      const data = await fetchOrderData(orderId);

      set(
        produce((state: TStates) => {
          state.orderData = {
            isLoading: false,
            data: data,
            isError: false,
          };
        })
      );
    } catch (error) {
      console.error("Error fetching order items:", error);
      set(
        produce((state: TStates) => {
          state.orderData = {
            isLoading: false,
            data: {},
            isError: false,
          };
        })
      );
    }
  },
}));
