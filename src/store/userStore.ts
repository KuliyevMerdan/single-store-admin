import { create } from "zustand";

import { produce } from "immer";
import { loginUser, fetchShopData } from "../api";

export const useUserStore = create((set: any) => ({
    isLoading: true,
    userCredentials: {
        "id": 0,
        "username": "",
        "name": "",
        "accessToken": "",
        "tenantId": 0
    },
    isError: true,
    shopId: 0,
    setloading: (boolean: boolean) => {
        set((state: any) => ( state.isLoading = boolean ))
    },
    setShopId: (shopId: number) => {
        set((state: any) => ( state.shopId = shopId ))
    },
    fetchUserCredentials: (token: string) => {
        loginUser(token).then(data => { 
            if(data !== 'error'){
                console.log(data)
                set(produce((state: any) => { state.userCredentials = data }));
                set(produce((state: any) => { state.isLoading = false }));
                set(produce((state: any) => { state.isError = false }));
            } else {
                console.log(data)
                set(produce((state: any) => { state.isError = true }));
                set(produce((state: any) => { state.isLoading = false }));
            }
        })
    },
    fetchShopData: (tenantId: number) => {
        fetchShopData(tenantId).then((shopIds) => {
            if (shopIds.length > 0) {
                set(produce((state: any) => {
                    state.shopId = shopIds[0]; // Assuming the first shop ID if there are multiple
                }));
            } else {
                set(produce((state: any) => {
                    state.shopId = 0;
                }));
            }
        });
    },
}));
