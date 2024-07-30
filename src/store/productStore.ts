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
  imagePreviewUrl: string | null ;
  reload: boolean;
  selectedCategoryId: number |string | undefined;
  hasCategoryChanged: boolean;
  setProducts: (products: Product[], totalQuantity: number) => void;
  setInputValue: <K extends keyof InputValues>(field: K, value: InputValues[K]) => void;
  setImagePreviewUrl: (url: string | null) => void;
  setHasCategoryChanged: (value: boolean) => void;
  loadProducts: (shopId: number, pageNum?: number, filterParams?: string, sortParams?: string) => Promise<void>;
  handleSubmit: (shopId: number, token: string) => Promise<void>;
  setReload: (value: boolean) => void;
  setSelectedCategoryId: (id: number) => void;
  resetValues: () => void;
}

export const useProductsStore = create<ProductsState>((set) => ({
  isLoading: false,
  isError: false,
  products: [],
  totalQuantity: 0,
  selectedCategoryId: 0,
  hasCategoryChanged: false,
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
  reload: false,
  
  // Updates products and totalQuantity state
  setProducts: (products, totalQuantity) =>
    set(produce((state: ProductsState) => {
      state.products = products;
      state.totalQuantity = totalQuantity;
    })),

  // Updates a specific input value
  setInputValue: (field, value) =>
    set(produce((state: ProductsState) => {
      (state.inputValues[field] as any) = value;
    })),

  // Updates image preview URL
  setImagePreviewUrl: (url) =>
    set(produce((state: ProductsState) => {
      state.imagePreviewUrl = url;
    })),

  // Sets the reload state
  setReload: (value) =>
    set(produce((state: ProductsState) => {
      state.reload = value;
    })),
  setSelectedCategoryId: (value: any) =>
    set(produce((state: ProductsState) => {
      state.selectedCategoryId = value;
    })),
  setHasCategoryChanged: (value: boolean) =>
    set(produce((state: ProductsState) => {
      state.hasCategoryChanged = value
    })),
  resetValues: () => {
    set(produce((state: ProductsState) => 
      state.inputValues = {
        image: undefined,
        name: '',
        stock: 0,
        price: 0,
        discount: 0,
        description: '',
        categoryId: 0,
      },
    ))
  },

  // Loads products from the API
  loadProducts: async (shopId, pageNum = 1, filterParams = '', sortParams = '') => {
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
  

  // Handles form submission and product creation
  handleSubmit: async (shopId, token) => {
    const formData = new FormData();
    const state = useProductsStore.getState();
    const { inputValues } = state;

    formData.append('name', inputValues.name);
    formData.append('price', String(inputValues.price));
    formData.append('discount', String(inputValues.discount));
    formData.append('description', inputValues.description);
    formData.append('publishStatus', 'true'); // Assuming this should be a string
    formData.append('sale_status', 'true');  // Assuming this should be a string
    formData.append('stock', String(inputValues.stock));
    formData.append('categoryId', String(inputValues.categoryId));
    formData.append('shopId', shopId.toString());

    if (inputValues.image) {
      formData.append('image', inputValues.image);
    }

    try {
      await createProduct(formData, token);

      // Reload products after successful creation
      const loadProducts = useProductsStore.getState().loadProducts;
      await loadProducts(shopId, 1, '', '');

    } catch (error) {
      console.error('Error creating product:', error);
      set({ isError: true });
    }
  },
}));
