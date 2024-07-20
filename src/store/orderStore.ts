import { create } from 'zustand';
import { produce } from 'immer';
import { fetchOrderList, fetchOrderItemsList, acceptOrder, rejectOrder } from '../api/api';
import { Order, OrderItem } from '../types/Order';

interface OrdersState {
  selectedSegment: string;
  orders: Order[];
  expandedOrderId: number | null;
  orderItems: OrderItem[];
  loading: boolean;
  setSegment: (segment: string) => void;
  setOrders: (orders: Order[]) => void;
  setExpandedOrderId: (orderId: number | null) => void;
  setOrderItems: (orderItems: OrderItem[]) => void;
  setLoading: (loading: boolean) => void;
  fetchOrders: (token: string, shopId: number) => void;
  fetchOrderItems: (token: string, orderId: number) => void;
  handleApproveOrder: (token: string) => void;
  handleRejectOrder: (token: string) => void;
}

export const useOrdersStore = create<OrdersState>((set, get) => ({
  selectedSegment: 'recent',
  orders: [],
  expandedOrderId: null,
  orderItems: [],
  loading: true,
  setSegment: (segment) => set(produce((state: OrdersState) => { state.selectedSegment = segment; })),
  setOrders: (orders) => set(produce((state: OrdersState) => { state.orders = orders; })),
  setExpandedOrderId: (orderId) => set(produce((state: OrdersState) => { state.expandedOrderId = orderId; })),
  setOrderItems: (orderItems) => set(produce((state: OrdersState) => { state.orderItems = orderItems; })),
  setLoading: (loading) => set(produce((state: OrdersState) => { state.loading = loading; })),
  fetchOrders: async (token, shopId) => {
    set({ loading: true });
    try {
      const data = await fetchOrderList(token, shopId);
      set({ orders: data.orders, loading: false });
    } catch (error) {
      console.error('Error fetching orders:', error);
      set({ loading: false });
    }
  },
  fetchOrderItems: async (token, orderId) => {
    set({ loading: true });
    try {
      const data = await fetchOrderItemsList(token, orderId);
      set({ orderItems: data.orderItems, loading: false });
    } catch (error) {
      console.error('Error fetching order items:', error);
      set({ loading: false });
    }
  },
  handleApproveOrder: async (token) => {
    const { expandedOrderId, fetchOrders } = get();
    if (!expandedOrderId) {
      console.error('No order selected');
      return;
    }
    set({ loading: true });
    try {
      await acceptOrder(expandedOrderId, token);
      console.log(`Order ${expandedOrderId} approved`);
      fetchOrders(token, 1);
    } catch (error) {
      console.error('Error approving order:', error);
      set({ loading: false });
    }
    set({ expandedOrderId: null, loading: false });
  },
  handleRejectOrder: async (token) => {
    const { expandedOrderId, fetchOrders } = get();
    if (!expandedOrderId) {
      console.error('No order selected');
      return;
    }
    set({ loading: true });
    try {
      await rejectOrder(expandedOrderId, token);
      console.log(`Order ${expandedOrderId} rejected`);
      fetchOrders(token, 1);
    } catch (error) {
      console.error('Error rejecting order:', error);
      set({ loading: false });
    }
    set({ expandedOrderId: null, loading: false });
  }
}));