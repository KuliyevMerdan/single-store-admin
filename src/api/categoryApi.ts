import { message } from "antd";
import api from "../plugins/axios";
import { useCategoriesStore } from "../store/categoryStore";
import { useShopStaticStore } from "../store/shopStore";
import i18n from "../plugins/reactI18n";

const shopId = useShopStaticStore?.getState()?.shopData?.data?.id;
export const fetchCategories = async (offset: number, searchValue: string) => {
  const response = await api.get<any>(`/categories`, {
    params: { offset, keyword: searchValue, limit: 10 },
  });
  // if (!response.status?.toString()?.startsWith("2")) {
  //   throw new Error(`Error while getting category: ${response.statusText}`);
  // }
  console.log("response", response);
  return response?.data;
};

export const createCategory = async (cb: any, sendInfo?: any) => {
  const categorySendInfo =
    sendInfo || useCategoriesStore?.getState()?.categorySendInfo;

  const response = await api.post(`/categories`, {
    ...categorySendInfo,
    shopId,
  });
  if (response.status?.toString()?.startsWith("2")) {
    cb();
  } else {
    console.log(response);
  }
};

export const updateCategory = async (cb: any) => {
  const categorySendInfo = useCategoriesStore?.getState()?.categorySendInfo;

  const response = await api.patch(
    `/categories/${categorySendInfo?.id}`,
    categorySendInfo
  );

  if (response.status?.toString()?.startsWith("2")) {
    cb();
  } else {
    console.log(response);
  }
};

export const deleteCategory = async (categoryId: string, successCb: any) => {
  try {
    const response = await api.delete(`/categories/${categoryId}`);

    if (response.status?.toString()?.startsWith("2")) {
      const categoriesTemp = { ...useCategoriesStore?.getState()?.categories };
      const setCategories = useCategoriesStore?.getState()?.setCategories;

      categoriesTemp.data = categoriesTemp?.data?.filter(
        (category) => Number(category?.id) !== Number(categoryId)
      );
      setCategories(categoriesTemp);
      successCb();
    } else {
      console.log(response);
    }
  } catch (error) {
    message.error(i18n.t("SomethingWentWrong"));
    console.error("Network error:", error);
    return { success: false, error: "Network error occurred" };
  }
};
