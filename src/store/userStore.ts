import { create } from "zustand";
import { produce } from "immer";
import { loginUser, fetchAllShopData } from "../api";
import { persist, createJSONStorage } from 'zustand/middleware';

export const useUserStore = create(
  persist(
    (set: any) => ({
      shopLoadingSuccess: false,
      isLoading: true,
      userCredentials: {
        id: 0,
        username: "",
        name: "",
        accessToken: "",
        tenantId: 0
      },
      isError: false,
      shopId: 0,
      setLoading: (boolean: boolean) => {
        set((state: any) => (state.isLoading = boolean));
      },
      setShopId: (shopId: number) => {
        set(produce((state: any) => { state.shopId = shopId }));
      },
      fetchUserCredentials: (token: any) => {
        loginUser(token).then(data => {
          if (data !== 'error') {
            console.log(data);
            set(produce((state: any) => { state.userCredentials = data; }));
            set(produce((state: any) => { state.isLoading = false; }));
            set(produce((state: any) => { state.isError = false; }));
          } else {
            console.log(data);
            set(produce((state: any) => { state.isError = true; }));
            set(produce((state: any) => { state.isLoading = false; }));
          }
        });
      },
      fetchShopData: (tenantId: number, token: string) => {
        fetchAllShopData(tenantId, token).then((response) => {
            const shopIds = response.shops || [];
            if (shopIds.length > 0) {
                set(produce((state: any) => {
                    state.shopId = shopIds[0].id; // Assuming the first shop ID if there are multiple
                    state.shopLoadingSuccess = true;
                }));
            } else {
                set(produce((state: any) => {
                    state.shopId = 0;
                    state.shopLoadingSuccess = true;
                }));
            }
        });
    }    
    }),
    {
      name: 'user-store', // Unique name for storage
      storage: createJSONStorage(() => sessionStorage), // Use sessionStorage
    }
  )
);
