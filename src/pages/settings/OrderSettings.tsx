import { useNavigate } from "react-router-dom";
import List from "../../components/List";
import { useTranslation } from "react-i18next";
import { Input } from "antd";
import { useSettingStore } from "../../store/settingsStore";
import { MainButton } from "@twa-dev/sdk/react";
import { useGeneralStore } from "../../store/generalStore";
import {
  darkDisabledButtonColor,
  lightDisabledButtonColor,
} from "../../config/themeConstants";
import { useThemeStore } from "../../store/themeStore";
import { useCallback, useEffect } from "react";
import { filterDataForEdit } from "../../functions/filterDataForEdit";
import containerVariants from "../../config/motionConstants";
import { motion } from "framer-motion";
import { saveOrderSettingsApi } from "../../api/settingsApi";
import TextArea from "antd/es/input/TextArea";

const OrderSettings = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const theme = useThemeStore((state) => state.theme);
  const primaryColor = useThemeStore((state) => state.primaryColor);
  const isButtonLoading = useGeneralStore((state) => state.isButtonLoading);
  const orderSettingsSendInfo = useSettingStore(
    (state) => state.orderSettingsSendInfo
  );
  const orderSettingsData = useSettingStore((state) => state.orderSettingsData);
  const loadOrderSettings = useSettingStore((state) => state.loadOrderSettings);
  const setOrderSettingsSendInfo = useSettingStore(
    (state) => state.setOrderSettingsSendInfo
  );

  const stateDifferenceObj = filterDataForEdit(orderSettingsData?.data, {
    ...orderSettingsSendInfo,
  });

  const isUpdateDisabled = !Object.keys(stateDifferenceObj)?.length;

  const isSaveDisabled = isUpdateDisabled;

  useEffect(() => {
    loadOrderSettings();

    //eslint-disable-next-line
  }, []);
  const handleInputChange = (value: any, type: string, e: any) => {
    e.stopPropagation();
    setOrderSettingsSendInfo({ ...orderSettingsSendInfo, [type]: value });
  };
  const handleSuccess = useCallback(() => {
    navigate("/");

    // if (!categories?.data?.length) loadOrderSettings();

    //eslint-disable-next-line
  }, []);
  const handleSubmit = () => {
    saveOrderSettingsApi(handleSuccess);
  };

  return (
    <motion.div
      variants={containerVariants}
      initial={"hidden"}
      animate={"visible"}
      exit={"exitOut"}
    >
      <List
        list={[
          {
            label: (
              <Input
                value={orderSettingsSendInfo?.minimumOrderPrice}
                onChange={(e) =>
                  handleInputChange(e.target.value, "minimumOrderPrice", e)
                }
                placeholder={`${t("MinimumOrderPrice")}`}
                type="number"
              />
            ),
            type: "input",
          },
        ]}
        hint={t("MinimumOrderPriceHint")}
        header={t("MinimumOrderPrice")}
      />{" "}
      <List
        list={[
          {
            label: (
              <TextArea
                value={orderSettingsSendInfo?.checkoutMessage}
                onChange={(e) =>
                  handleInputChange(e.target.value, "checkoutMessage", e)
                }
                autoSize={{ maxRows: 2 }}
                placeholder={`${t("WriteHere")} `}
                variant="borderless"
              />
            ),
            type: "input",
          },
        ]}
        header={t("CheckoutMessage")}
        hint={t("CheckoutMessageHint")}
      />{" "}
      <MainButton
        text={t("Save")}
        onClick={handleSubmit}
        progress={isButtonLoading?.save}
        disabled={isSaveDisabled}
        color={
          isSaveDisabled
            ? theme === "dark"
              ? darkDisabledButtonColor
              : lightDisabledButtonColor
            : primaryColor
        }
      />
    </motion.div>
  );
};

export default OrderSettings;
