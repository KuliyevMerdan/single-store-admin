import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { produce } from 'immer';
import {  updateShop, imageUrl, createShop, fetchShopData } from '../api/api';


export const useShopStore = create(
  persist(
    (set: any) => ({
      description: '',
      createdId: 0,
      avatarSrc: '',
      shopName: '',      showInput: false,
      phoneNumber: 0,
      location: '',
      initialShopName: '',
      initialDescription: '',
      shopValues: {
        userId: 0,
        image: undefined,
        shopName: '',
        description: '',
        location: '',
      },
      imagePreviewUrl: '',
      isLoading: false,
      isError: false,
      createSuccess: false,
      shopLoadingSuccess: false,
      shopId: 0,
      setShopId: (value: number) =>
        set(produce((state: any) => {
          state.shopId = value;
        })),
      setDescription: (value: string) =>
        set(produce((state: any) => {
          state.description = value;
        })),
        setInitialDescription: (value: string) =>
        set(produce((state: any) => {
          state.initialDescription = value;
        })),
        setInitialShopName: (value: string) =>
        set(produce((state: any) => {
          state.initialName = value;
        })),
      setAvatarSrc: (value: any) =>
        set(produce((state: any) => {
          state.avatarSrc = value;
        })),
      setShopName: (value: string) =>
        set(produce((state: any) => {
          state.shopName = value;
        })),
      setShowInput: (value: any) =>
        set(produce((state: any) => {
          state.showInput = value;
        })),
      setInputValue: (field: string, value: any) =>
        set(produce((state: any) => {
          state.shopValues[field] = value;
        })),
      setImagePreviewUrl: (url: any) =>
        set(produce((state: any) => {
          state.imagePreviewUrl = url;
        })),
      setLoading: (value: boolean) =>
        set(produce((state: any) => {
          state.isLoading = value;
        })),
      setError: (value: boolean) =>
        set(produce((state: any) => {
          state.isError = value;
        })),


      fetchShopData: (userId: number, token: string) => {
        set({ isLoading: true, isError: false });
        fetchShopData(userId, token).then((response) => {
            set(produce((state: any) => {
                if (!response.error) {
                      // If valid shop data is received
                      state.shopId = response.id;
                      state.description = response.description;
                      state.avatarSrc = imageUrl + response.imageUrl;
                      state.shopName = response.shopName;
                      state.location = response.location;
                      state.shopLoadingSuccess = true;
                      state.initialShopName = response.shopName;
                      state.initialDescription = response.description;
                  } else {
                      // Handle errors based on the error code
                      if (response.error === "NO_ROWS" || "BAD_REQUEST") {
                          state.shopId = 0;
                          state.shopLoadingSuccess = true;
                      }       
                  }
                  state.isLoading = false;
              }));
          }).catch((error) => {
              // Handle any additional errors that may occur during the fetch
              set({ isLoading: false, isError: true });
              console.error("Error fetching shop data:", error);
          });
      },
      
      
      // loadShopInfo: async (shopId: any) => {
      //   set({ isLoading: true, isError: false });
      //   try {
      //     const shopInfo = await fetchShopInfo(shopId);
      //     set(produce((state: any) => {
      //       state.description = shopInfo.description;
      //       state.avatarSrc = imageUrl + shopInfo.imageUrl;
      //       state.shopName = shopInfo.shopName;
      //       state.isLoading = false;
      //     }));
      //   } catch (error) {
      //     console.error('Error fetching shop info:', error);
      //     set({ isLoading: false, isError: true });
      //   }
      // },
      handleImageUpload: async (event: any, shopId: any, token: string) => {
        const file = event.target.files?.[0];
        if (file) {
          const reader = new FileReader();
          reader.onloadend = () => {
            set(produce((state: any) => { state.avatarSrc = reader.result }));
          };
          reader.readAsDataURL(file);
          const formData = new FormData();
          formData.append('image', file);
          try {
            await updateShop(shopId, formData, token);
          } catch (error) {
            console.error('Error updating shop:', error);
            set({ isLoading: false, isError: true });
          }
        }
      },
      handleDescriptionSubmit: async (shopId: number, description: string, token: string) => {
        const formData = new FormData();
        formData.append('description', description);
        try {
          await updateShop(shopId, formData, token);
        } catch (error) {
          console.error('Error updating shop:', error);
          set({ isLoading: false, isError: true });
        }
      },
      handleDescriptionChange: (event: { target: { value: string | Blob; }; }) => {
        set(produce((state: any) => { state.description = event.target.value }));
      },
      handleNameChange: (event: { target: { value: string | Blob; }; }) => {
        set(produce((state: any) => { state.shopName = event.target.value }));
      },
      handleNameUpdate: async (shopId: any, shopName: string, token: any) => {
        set({ isLoading: true, isError: false });
        const formData = new FormData();
        formData.append('shopName', shopName);
        try {
          await updateShop(shopId, formData, token);
          set(produce((state: any) => {
            state.shopName = shopName;
            state.showInput = false;
            state.isLoading = false;
          }));
        } catch (error) {
          console.error('Error updating shop:', error);
          set({ isLoading: false, isError: true });
        }
      },
      handleButtonClick: () => {
        set(produce((state: any) => { state.showInput = !state.showInput }));
      },
      handleSubmit: async (token: string, userId: number) => {
        set({ isLoading: true, isError: false });
        const formData = new FormData();
        const state = useShopStore.getState();
        const { shopValues } = state;
        formData.append('userId', String(userId));
        formData.append('shopName', shopValues.shopName);
        formData.append('description', shopValues.description);
        formData.append('location', shopValues.location);
        if (shopValues.image) {
          formData.append('image', shopValues.image);
        }
        try {
          await createShop(formData, token).then((data) => {
            if(data !== 'error') {
              set(produce((state: any) => {
                state.createdId = data.code;
                state.isLoading = false;
                state.createSuccess = true;
              }));
            }
          });
          set({ isLoading: false });
        } catch (error) {
          console.error('Error creating shop:', error);
          set({ isLoading: false, isError: true });
        }
      },
    }),
    {
      name: 'shop-storage', // unique name
      storage: createJSONStorage(() => sessionStorage), // session storage
    }
  )
);
