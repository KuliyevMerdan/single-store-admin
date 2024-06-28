import { create } from 'zustand';
import {produce} from 'immer';
import { fetchCategories } from '../api';

interface Category {
  id: number;
  name: string;
}

interface CategoriesState {
  categories: Category[];
  inputValue: string;
  setCategories: (categories: Category[]) => void;
  setInputValue: (inputValue: string) => void;
  loadCategories: (shopId: number) => void;
  handleInputChange: (value: string) => void;
  //handleSubmit: (token: string) => Promise<void>;
  //updateCategory: (id: string, name: string, token: string) => Promise<void>;
}

export const useCategoriesStore = create<CategoriesState>((set) => ({
  categories: [],
  inputValue: '',
  isLoading: false,
  setCategories: (categories) =>
    set(produce((state: CategoriesState) => { state.categories = categories })),
  setInputValue: (inputValue) =>
    set(produce((state: CategoriesState) => { state.inputValue = inputValue })),
  loadCategories: async (shopId) => {
    set(produce((state: any) => { state.isLoading = true }));
    fetchCategories(shopId).then(data => {
      set(produce((state: any) => state.categories = data.categories) )
      set(produce((state: any) => { state.isLoading = false }));
    });
  },
  handleInputChange: (value) => {
    set(produce((state: CategoriesState) => { state.inputValue = value }));
  },
  
}));
