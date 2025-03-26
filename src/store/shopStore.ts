import { create } from "zustand";
import { produce } from "immer";
import {
  updateShop,
  createShop,
  fetchShopDataApi,
  postWorkingHours,
} from "../api/shopApi";
import { TItem } from "../types/general";
import { TShop } from "../types/shop";
import { createJSONStorage, persist } from "zustand/middleware";
import { useGeneralStore } from "./generalStore";
import { useUserStore } from "./userStore";
import { message } from "antd";
import i18n from "../plugins/reactI18n";
import WebApp from "@twa-dev/sdk";

type TStates = {
  shopSendInfo: TShop;
  imagePreviewUrl: string;
  isWorkHourModalOpen: boolean;
};

type TActions = {
  setShopSendInfo: (shopSendInfo: TShop) => void;
  setIsWorkHourModalOpen: (isOpen: boolean) => void;
  setImagePreviewUrl: (url: string) => void;
  handleSubmit: (
    successCb: () => void,
    type?: string,
    sendInfo?: TShop
  ) => Promise<void>;
  handleSaveWorkingHours: (sendInfo?: TShop) => Promise<void>;
};

type TStatesStatic = {
  shopData: TItem<TShop>;
};

type TActionsStatic = {
  setShopData: (shopData: TItem<TShop>) => void;
  fetchShopData: () => Promise<void>;
};

const shopInitialValues: TShop = {
  shopName: "",
  description: "",
  location: {
    lng: undefined,
    lat: undefined,
  },
  address: "",
  // phoneNumber: WebApp?.initDataUnsafe?.user?.phone,
};
const setButtonLoading = useGeneralStore.getState().setIsButtonLoading;

export const useShopStore = create<TStates & TActions>()((set, get) => ({
  shopSendInfo: shopInitialValues,
  imagePreviewUrl: "",
  isWorkHourModalOpen: false,

  setShopSendInfo: (shopSendInfo: TShop) =>
    set(
      produce((state: TStates) => {
        state.shopSendInfo = shopSendInfo;
      })
    ),
  setIsWorkHourModalOpen: (isWorkHourModalOpen: boolean) =>
    set(
      produce((state: TStates) => {
        state.isWorkHourModalOpen = isWorkHourModalOpen;
      })
    ),

  setImagePreviewUrl: (url: string) =>
    set(
      produce((state: TStates) => {
        state.imagePreviewUrl = url;
      })
    ),

  handleSubmit: async (
    successCb: any,
    type = "create",
    updateSendInfo?: TShop
  ) => {
    const formData = new FormData();
    const spreadData = type === "create" ? get()?.shopSendInfo : updateSendInfo;
    let shopSendInfoCopy: TShop & { userId?: number } = {
      ...spreadData,
      userId: useUserStore.getState()?.userCredentials?.data?.userId,
    };

    Object.keys(shopSendInfoCopy).forEach((key) => {
      const value = shopSendInfoCopy[key as keyof TShop];

      if (key === "image") {
        if (shopSendInfoCopy?.image?.localImage) {
          formData.append(key, shopSendInfoCopy?.image?.imageUpload);
        }
      } else if (key === "location" || key === "workingHours") {
        formData.append(key, JSON.stringify(value));
      } else {
        // Otherwise, append as a regular key-value pair

        formData.append(key, String(value));
      }
    });
    const shopData = useShopStaticStore.getState()?.shopData;
    const successResponseHandler = (data: any) => {
      const fetchShopData = useShopStaticStore.getState()?.fetchShopData;
      if (data !== "error") {
        if (type === "create") {
          shopSendInfoCopy = {
            ...shopSendInfoCopy,
            id: data?.code,
            username: WebApp?.initDataUnsafe?.user?.username,
          };
          set(
            produce((state: TStates) => {
              state.shopSendInfo.id = data?.code;
            })
          );
        }
        console.log("setting data", { ...shopData?.data, ...shopSendInfoCopy });
        // setShopData({
        //   data: { ...shopData?.data, ...shopSendInfoCopy },
        //   isLoading: false,
        //   isError: false,
        // });
        fetchShopData();
        successCb();
        setButtonLoading({ save: false });
      }
    };

    const errorResponseHandler = (error: any) => {
      setButtonLoading({ save: false });
      console.log(error?.status, error);
      if (error?.status === 413) {
        message.error(i18n.t("FileIsTooLarge"));
      }
    };

    try {
      setButtonLoading({ save: true });
      if (type === "create") {
        await createShop(formData).then((data) => {
          successResponseHandler(data);
        });
      } else {
        if (shopSendInfoCopy?.workingHours?.length) {
          shopSendInfoCopy.workingHours = shopSendInfoCopy.workingHours.map(
            (hour) => {
              return { ...hour, shopId: shopData?.data?.id };
            }
          );

          await postWorkingHours({
            workingHours: shopSendInfoCopy?.workingHours,
          });
        }
        if (spreadData && Object?.values(spreadData)?.length) {
          console.log("in shop store");
          await updateShop(formData).then((data) => {
            successResponseHandler(data);
          });
        }
      }
    } catch (error: any) {
      errorResponseHandler(error);
    }
  },
  handleSaveWorkingHours: async (updateSendInfo?: TShop) => {
    const shopSendInfoCopy: TShop & { userId?: number } = {
      ...updateSendInfo,
      userId: useUserStore.getState()?.userCredentials?.data?.userId,
    };

    const shopData = useShopStaticStore.getState()?.shopData;

    const errorResponseHandler = (error: any) => {
      console.log(error?.status, error);
      if (error?.status === 413) {
        message.error(i18n.t("FileIsTooLarge"));
      }
    };

    try {
      if (shopSendInfoCopy?.workingHours?.length) {
        shopSendInfoCopy.workingHours = shopSendInfoCopy.workingHours.map(
          (hour) => {
            return { ...hour, shopId: shopData?.data?.id };
          }
        );

        const response = await postWorkingHours({
          workingHours: shopSendInfoCopy?.workingHours,
        });
        if (response) {
          set(
            produce((state: TStates) => {
              state.shopSendInfo.workingHours = response;
            })
          );
        }
      }
    } catch (error: any) {
      errorResponseHandler(error);
    }
  },
}));

export const useShopStaticStore = create<TStatesStatic & TActionsStatic>()(
  persist(
    (set) => ({
      shopData: {
        data: shopInitialValues as TShop,
        isLoading: true,
        isError: false,
      },
      setShopData: (data: TItem<TShop>) =>
        set(
          produce((state: TStatesStatic) => {
            state.shopData = data;
          })
        ),

      fetchShopData: async () => {
        try {
          const response = await fetchShopDataApi();
          set(
            produce((state: TStatesStatic) => {
              state.shopData = {
                data:
                  !response || "error" in response
                    ? ({ id: "new", ...shopInitialValues } as TShop)
                    : {
                        ...response,
                        image: {
                          serverImage: response?.imageUrl,
                        },
                      },
                isLoading: false,
                isError: false,
              };
            })
          );
          if (response && !("error" in response)) {
            const webUsername = WebApp?.initDataUnsafe?.user?.username;

            const handleSubmit = useShopStore?.getState()?.handleSubmit;
            if (webUsername && response?.username !== webUsername) {
              handleSubmit(() => console.log("saved"), "update", {
                username: webUsername,
              });
            }
          }
        } catch (error) {
          set(
            produce((state: TStatesStatic) => {
              state.shopData.isError = true;
              state.shopData.isLoading = false;
            })
          );
          console.error("Error fetching shop data:", error);
        }
      },
    }),
    {
      name: "shopStore",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
