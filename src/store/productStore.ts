import { create } from "zustand";
import { produce } from "immer";
import { TProduct, TProducts } from "../types/product";
import { TItem } from "../types/general";
import {
  createProduct,
  fetchProductById,
  fetchProducts,
  updateProduct,
} from "../api/productApi";
import { useGeneralStore } from "./generalStore";
import { useShopStaticStore } from "./shopStore";
import { message } from "antd";
import i18n from "../plugins/reactI18n";
import { isObject } from "../functions/isObject";

type TStates = {
  products: TProducts;
  productData: TItem<TProduct>;
  productsByCategory: TProducts;
  productSendInfo: TProduct;
};
type TActions = {
  loadProducts: (offset?: number, searchValue?: string) => void;
  loadProductsByCategory: (
    categoryId: string,
    offset?: number,
    searchValue?: string
  ) => void;
  handleSubmit: (
    successCb: any,
    type: string,
    updateSendInfo?: TProduct
  ) => Promise<void>;
  resetValues: () => void;
  setProductSendInfo: (product: TProduct) => void;
  setProductData: (products: TItem<TProduct>) => void;
  getProductById: (id: string) => Promise<void>;
};

const initialProductState = {
  image: {},
  name: "",
  publishStatus: true,
  saleStatus: false,
};
const setButtonLoading = useGeneralStore.getState().setIsButtonLoading;

// const getDefaultImg = async () => {
//   const fileUrl = `/assets/default_tm.png`;
//   const response = await fetch(fileUrl);
//   const blob = await response.blob();

//   return blob;
// };

export const useProductsStore = create<TStates & TActions>((set, get) => ({
  products: { data: [], isLoading: true, isError: false, hasMore: true },
  productSendInfo: initialProductState,
  productData: { data: initialProductState, isLoading: false, isError: false },
  productsByCategory: {
    data: [],
    isLoading: true,
    isError: false,
    hasMore: true,
  },

  setProductData: (productData) =>
    set(
      produce((state: TStates) => {
        state.productData = productData;
      })
    ),
  setProductSendInfo: (productSendInfo) =>
    set(
      produce((state: TStates) => {
        state.productSendInfo = productSendInfo;
      })
    ),

  resetValues: () => {
    set(
      produce((state: TStates) => {
        state.productData = {
          data: initialProductState,
          isLoading: false,
          isError: false,
        };
        state.productSendInfo = initialProductState;
      })
    );
  },

  loadProducts: async (offset = 0, searchValue = "") => {
    try {
      const data = await fetchProducts(offset, searchValue);
      set(
        produce((state: TStates) => {
          state.products = {
            data: !offset
              ? data?.products
              : [...get().products.data, ...data.products],
            isLoading: false,
            isError: false,
            hasMore:
              !!data?.products?.length && data?.products?.length % 15 === 0,
          };
        })
      );
    } catch (error: any) {
      console.log(error);
      const tempData = {
        data: [],
        isLoading: false,
        hasMore: false,
        isError: true,
      };
      set(
        produce((state: TStates) => {
          state.products = tempData;
        })
      );
    }
  },
  loadProductsByCategory: async (categoryId, offset = 0, searchValue = "") => {
    try {
      const data = await fetchProducts(offset, searchValue, categoryId);

      set(
        produce((state: TStates) => {
          state.productsByCategory = {
            data: !offset
              ? data?.products
              : [...get().products.data, ...data.products],
            isLoading: false,
            isError: false,
            hasMore:
              !!data?.products?.length && data?.products?.length % 15 === 0,
          };
        })
      );
    } catch (error: any) {
      console.log(error);
      const tempData = {
        data: [],
        isLoading: false,
        hasMore: false,
        isError: true,
      };

      set(
        produce((state: TStates) => {
          state.productsByCategory = tempData;
        })
      );
    }
  },
  getProductById: async (id: string) => {
    try {
      const data = await fetchProductById(id);
      set(
        produce((state: TStates) => {
          const dataTemp = {
            ...data,
            image: {
              serverImage: data?.imageUrl,
            },
            categoryId: {
              value: data?.categoryId,
              name: data?.categoryName,
            },
          };
          state.productData = {
            data: dataTemp,
            isLoading: false,
            isError: false,
          };
          state.productSendInfo = dataTemp;
        })
      );
    } catch (error: any) {
      console.log(error);
      set(
        produce((state: TStates) => {
          state.products = {
            data: [],
            isLoading: false,
            isError: true,
          };
        })
      );
    }
  },
  handleSubmit: async (
    successCb: any,
    type = "create",
    updateSendInfo?: TProduct
  ) => {
    const formData = new FormData();
    const spreadData =
      type === "create" ? get()?.productSendInfo : updateSendInfo;
    const shopId = useShopStaticStore.getState().shopData?.data?.id;
    let productSendInfoCopy: TProduct & { shopId?: number | string } = {
      ...spreadData,
      shopId,
    };

    for (const key of Object.keys(productSendInfoCopy)) {
      const value = productSendInfoCopy[key as keyof TProduct];

      if (key === "image") {
        if (productSendInfoCopy?.image?.localImage) {
          formData.append(key, productSendInfoCopy?.image?.imageUpload);
        }
        // else {
        //   const defaultImg = await getDefaultImg();
        //   formData.append(key, defaultImg);
        //   console.log("Default image appended:", defaultImg);
        // }
      } else if (key === "categoryId") {
        formData.append(key, String(isObject(value)));
      } else {
        formData.append(key, String(value));
      }
    }
    const successResponseHandler = (data: any) => {
      if (data !== "error") {
        if (type === "create") {
          productSendInfoCopy = { ...productSendInfoCopy, id: data?.code };
          set(
            produce((state: TStates) => {
              state.productSendInfo.id = data?.code;
            })
          );
        }
        set(
          produce((state: TStates) => {
            state.productData = {
              data: { ...productSendInfoCopy },
              isLoading: false,
              isError: false,
            };
          })
        );

        successCb();
        setButtonLoading({ save: false });
      }
    };

    const errorResponseHandler = (error: any) => {
      setButtonLoading({ save: false });
      if (error?.status === 413) {
        message.error(i18n.t("FileIsTooLarge"));
      }
    };
    try {
      setButtonLoading({ save: true });
      if (type === "create") {
        await createProduct(formData).then((data) => {
          successResponseHandler(data);
        });
      } else {
        await updateProduct(get()?.productData?.data?.id, formData).then(
          (data) => {
            successResponseHandler(data);
          }
        );
      }
    } catch (error: any) {
      errorResponseHandler(error);
    }
  },
}));
