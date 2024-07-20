import { create } from 'zustand';
import { produce } from 'immer';
import { deleteCategory, fetchCategories } from '../api/api';

interface Category {
  id: number;
  name: string;

}

interface CategoriesState {
  categories: Category[];
  //inputValue: string;
  isLoading: boolean;
  setCategories: (categories: Category[]) => void;
//setInputValue: (inputValue: string) => void;
  loadCategories: (shopId: number) => void;
  //handleInputChange: (value: string) => void;
  deleteCategory: (categoryId: number, token: string) => void;
}

export const useCategoriesStore = create<CategoriesState>((set) => ({
  categories: [],
  isLoading: false,
  setCategories: (categories) =>
    set(produce((state: CategoriesState) => { state.categories = categories })),
  loadCategories: async (shopId) => {
    set(produce((state: CategoriesState) => { state.isLoading = true }));
    try {
      const data = await fetchCategories(shopId);
      set(produce((state: CategoriesState) => {
        state.categories = data.categories;
        state.isLoading = false;
      }));
    } catch (error) {
      console.error('Error loading categories:', error);
      set(produce((state: CategoriesState) => { state.isLoading = false }));
    }
  },
  deleteCategory: (categoryId: number, token: string) => {
    deleteCategory(categoryId, token).then(data => {
      if (data !== 'error') {
        set(produce((state: CategoriesState) => {
          state.categories = state.categories.filter(category => category.id !== categoryId);
        }));
      } else if(data === 'error') {
        console.error('Error deleting category:', data);
      }
    })
  }
}));
