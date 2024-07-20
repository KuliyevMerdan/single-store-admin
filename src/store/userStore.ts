import { create } from "zustand";
import { produce } from "immer";
import { loginUser } from "../api/api";
import { persist, createJSONStorage } from 'zustand/middleware';

export const useUserStore = create(
  persist(
    (set: any) => ({
      isLoading: true,
      userCredentials: {
        userId: 0,
        username: "",
        name: "",
        accessToken: ""
      },
      isError: false,
      setLoading: (boolean: boolean) => {
        set((state: any) => (state.isLoading = boolean));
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
    }),
    {
      name: 'user-store', // Unique name for storage
      storage: createJSONStorage(() => sessionStorage), // Use sessionStorage
    }
  )
);
