import { create } from 'zustand';
import { produce } from 'immer';
import { fetchProductsPage, createProduct } from '../api/api';
import { Product } from '../types/Product';

interface InputValues {
  image: File | undefined;
  name: string;
  stock: number;
  price: number;
  discount: number;
  description: string;
  categoryId: number;
}

interface ProductsState {
  isLoading: boolean;
  isError: boolean;
  products: Product[];
  totalQuantity: number;
  inputValues: InputValues;
  imagePreviewUrl: string | null;
  reload: boolean;
  setProducts: (products: Product[], totalQuantity: number) => void;
  setInputValue: <K extends keyof InputValues>(field: K, value: InputValues[K]) => void;
  setImagePreviewUrl: (url: string | null) => void;
  loadProducts: (shopId: any, pageNum: number, filterParams: undefined | string, sortParams: string | undefined) => void;
  handleSubmit: (shopId: number, token: string, ) => Promise<void>;
  setReload: (boolean: boolean) => void;
}

export const useProductsStore = create<ProductsState>((set) => ({
  isLoading: false,
  products: [],
  totalQuantity: 0,
  inputValues: {
    image: undefined,
    name: '',
    stock: 0,
    price: 0,
    discount: 0,
    description: '',
    categoryId: 0,
  },
  imagePreviewUrl: null,
  isError: false,
  reload: false,
  setProducts: (products, totalQuantity) =>
    set(produce((state: ProductsState) => {
      state.products = products;
      state.totalQuantity = totalQuantity;
    })),
  setInputValue: (field, value) =>
    set(produce((state: ProductsState) => {
      (state.inputValues[field] as any) = value;
    })),
  setImagePreviewUrl: (url) =>
    set(produce((state: ProductsState) => {
      state.imagePreviewUrl = url;
    })),
    setReload: (boolean) =>
    set(produce((state: ProductsState) => {
      state.reload = boolean;
    })),
  loadProducts: async (shopId: any, pageNum: number = 1, filterParams: undefined | string = '', sortParams: string | undefined = '') => {
    set({ isLoading: true, isError: false });
    try {
      const data = await fetchProductsPage(shopId, pageNum, filterParams, sortParams);
      set(produce((state: ProductsState) => {
        state.products = data.products;
        state.totalQuantity = data.totalQuantity;
        state.isLoading = false;
      }));
    } catch (error) {
      console.error('Error fetching products:', error);
      set({ isLoading: false, isError: true });
    }
  },
  handleSubmit: async (shopId, token ) => {
    const formData = new FormData();
    const state = useProductsStore.getState();
    const { inputValues } = state;
    formData.append('name', inputValues.name);
    formData.append('price', String(inputValues.price));
    formData.append('discount', String(inputValues.discount));
    formData.append('description', inputValues.description);
    formData.append('publishStatus', 'true');
    formData.append('sale_status', 'true');
    formData.append('stock', String(inputValues.stock));
    formData.append('categoryId', String(inputValues.categoryId));
    formData.append('shopId', shopId.toString());
    if (inputValues.image) {
      formData.append('image', inputValues.image);
    }
    console.log(formData)  
      // Load products again to reflect the newly created product
    const loadProducts = useProductsStore.getState().loadProducts;
    loadProducts(shopId, 1, '', '');
    try {
      await createProduct(formData, token);
    } catch (error) {
      console.error('Error creating product:', error);
      set({ isError: true });
    }
  }
}));
