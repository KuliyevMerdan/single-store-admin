import { create } from 'zustand';
import { produce } from 'immer';
import { fetchShopInfo, updateShop, imageUrl, createShop } from '../api';

export const useShopStore = create((set: any) => ({
  description: '',
  avatarSrc: undefined as string | undefined,
  shopName: '',
  showInput: false,
  shopValues: {
    tenantId: 0,
    image: undefined,
    shopName: '',
    description: '',
    location: '',
  },
  imagePreviewUrl: '',
  isLoading: false,
  isError: false,
  setDescription: (value: string) =>
    set(produce((state: any) => {
      state.description = value;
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
  loadShopInfo: async (shopId: any) => {
    set({ isLoading: true, isError: false });
    try {
      const shopInfo = await fetchShopInfo(shopId);
      set(produce((state: any) => { 
        state.description = shopInfo.description;
        state.avatarSrc = imageUrl + shopInfo.image;
        state.shopName = shopInfo.shopName;
        state.isLoading = false;
      }));
    } catch (error) {
      console.error('Error fetching shop info:', error);
      set({ isLoading: false, isError: true });
    }
  },
  handleImageUpload: (event: any, shopId: any, token: string) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        set(produce((state: any) => { state.avatarSrc = reader.result }));
      };
      reader.readAsDataURL(file);
      const formData = new FormData();
      formData.append('image', file);
      updateShop(shopId, formData, token).catch(error => {
        console.error('Error updating shop:', error);
        set({ isLoading: false, isError: true });
      });
    }
  },
  handleDescriptionChange: async (event: { target: { value: string | Blob; }; }, shopId: any, token: any) => {
    set({ isLoading: true, isError: false });
    const formData = new FormData();
    formData.append('description', event.target.value);
    try {
      await updateShop(shopId, formData, token);
      set(produce((state: any) => { 
        state.description = event.target.value;
        state.isLoading = false;
      }));
    } catch (error) {
      console.error('Error updating shop:', error);
      set({ isLoading: false, isError: true });
    }
  },
  handleNameChange: async (event: { target: { value: string | Blob; }; }) => {
    set(produce((state: any) => { state.shopName = event.target.value }));
  },
  handleNameUpdate: async (event: { target: { value: string | Blob; }; }, shopId: any, token: any) => {
    set({ isLoading: true, isError: false });
    const formData = new FormData();
    formData.append('shopName', event.target.value);
    try {
      await updateShop(shopId, formData, token);
      set(produce((state: any) => {
        state.shopName = event.target.value;
        state.showInput = !state.showInput;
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
  handleSubmit: async (token: string, tenantId: number) => {
    set({ isLoading: true, isError: false });
    const formData = new FormData();
    const state = useShopStore.getState();
    const { shopValues } = state;
    formData.append('tenantId', String(tenantId));
    formData.append('name', shopValues.shopName);
    formData.append('description', shopValues.description);
    formData.append('location', shopValues.location);
    if (shopValues.image) {
      formData.append('image', shopValues.image);
    }
    try {
      await createShop(formData, token);
      set({ isLoading: false });
    } catch (error) {
      console.error('Error creating shop:', error);
      set({ isLoading: false, isError: true });
    }
  },
}));
