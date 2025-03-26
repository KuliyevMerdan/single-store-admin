import { create } from "zustand";
import { produce } from "immer";
import { TCategory } from "../types/category";
import { TItem } from "../types/general";
import { fetchCategories } from "../api/categoryApi";

type TStates = {
  categories: TItem<TCategory[]> & { hasMore?: boolean };
  categorySendInfo: TCategory;
  categoryData: TItem<TCategory>;
};
type TActions = {
  setCategories: (categories: TItem<TCategory[]>) => void;
  setCategorySendInfo: (categories: TCategory) => void;
  setCategoryData: (categories: TItem<TCategory>) => void;
  loadCategories: (offset?: number, searchValue?: string) => void;
};

const initialCategoryData = {
  name: "",
};

export const useCategoriesStore = create<TStates & TActions>((set, get) => ({
  categories: { data: [], isLoading: true, isError: false, hasMore: true },
  categorySendInfo: initialCategoryData,
  categoryData: { data: {}, isLoading: false, isError: false },
  setCategories: (categories) =>
    set(
      produce((state: TStates) => {
        state.categories = categories;
      })
    ),
  setCategoryData: (categoryData) =>
    set(
      produce((state: TStates) => {
        state.categoryData = categoryData;
      })
    ),
  setCategorySendInfo: (categorySendInfo) =>
    set(
      produce((state: TStates) => {
        state.categorySendInfo = categorySendInfo;
      })
    ),

  loadCategories: async (offset = 0, searchValue = "") => {
    const inProducts = window.location.href.endsWith("products");
    try {
      const data = await fetchCategories(offset, searchValue);
      data.categories = inProducts
        ? data?.categories?.filter((cat: TCategory) => cat?.productCount)
        : data?.categories;
      set(
        produce((state: TStates) => {
          state.categories = {
            data: !offset
              ? data?.categories
              : [...get().categories.data, ...data.categories],
            isLoading: false,
            isError: false,
            hasMore:
              !!data?.categories?.length && data?.categories?.length % 10 === 0,
          };
        })
      );
    } catch (error: any) {
      console.log(error);
      set(
        produce((state: TStates) => {
          state.categories = {
            data: [],
            isLoading: false,
            hasMore: false,
            isError: true,
          };
        })
      );
    }
  },
}));
