import { useNavigate } from "react-router-dom";
import List from "../../components/List";
import { useTranslation } from "react-i18next";
import { useSettingStore } from "../../store/settingsStore";
import { MainButton } from "mk-start-sdk/react";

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
import { saveBotSettingsApi } from "../../api/settingsApi";
import TextArea from "antd/es/input/TextArea";
import UploadImageButton from "../../components/UploadImageButton";
import { imageUrl } from "../../api";
import { FaTrash } from "react-icons/fa";
import { Image } from "antd";
import styled from "styled-components";

const StyledImage = styled(Image)`
  width: 100% !important;
  & .ant-image {
    width: 100% !important;
  }
`;

const BotSettings = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const theme = useThemeStore((state) => state.theme);
  const primaryColor = useThemeStore((state) => state.primaryColor);
  const isButtonLoading = useGeneralStore((state) => state.isButtonLoading);
  const botSettingsSendInfo = useSettingStore(
    (state) => state.botSettingsSendInfo
  );
  const botSettingsData = useSettingStore((state) => state.botSettingsData);
  const loadBotSettings = useSettingStore((state) => state.loadBotSettings);
  const setBotSettingsSendInfo = useSettingStore(
    (state) => state.setBotSettingsSendInfo
  );

  const stateDifferenceObj = filterDataForEdit(botSettingsData?.data, {
    ...botSettingsSendInfo,
  });

  const isUpdateDisabled = !Object.keys(stateDifferenceObj)?.length;

  const isSaveDisabled = isUpdateDisabled;

  useEffect(() => {
    loadBotSettings();

    //eslint-disable-next-line
  }, []);
  const handleInputChange = (value: any, type: string, e: any) => {
    e.stopPropagation();
    setBotSettingsSendInfo({ ...botSettingsSendInfo, [type]: value });
  };
  const handleSuccess = useCallback(() => {
    navigate("/");

    //eslint-disable-next-line
  }, []);
  const handleSubmit = () => {
    const formData = new FormData();

    if (botSettingsSendInfo?.greetingMessage) {
      formData?.append("greetingMessage", botSettingsSendInfo?.greetingMessage);
    }
    if (botSettingsSendInfo?.image?.localImage) {
      formData.append("image", botSettingsSendInfo?.image?.imageUpload);
    }
    saveBotSettingsApi(formData, handleSuccess);
  };

  const imgSrc = botSettingsSendInfo?.image?.serverImage
    ? `${imageUrl}${botSettingsSendInfo?.image?.serverImage}`
    : botSettingsSendInfo?.image?.localImage
    ? botSettingsSendInfo?.image?.localImage
    : "";

  const handleImageDelete = () => {
    setBotSettingsSendInfo({ ...botSettingsSendInfo, ["image"]: null });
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
              <TextArea
                value={botSettingsSendInfo?.greetingMessage}
                onChange={(e) =>
                  handleInputChange(e.target.value, "greetingMessage", e)
                }
                autoSize={{ maxRows: 2 }}
                placeholder={`${t("WriteHere")} `}
                variant="borderless"
              />
            ),
            type: "input",
          },
        ]}
        header={t("GreetingMessage")}
        hint={t("GreetingMessageHint")}
      />
      {imgSrc ? (
        <div style={{ marginTop: "16px", width: "100%" }}>
          <StyledImage
            src={imgSrc}
            style={{
              height: "200px",
              width: "100%",
              objectFit: "cover",
              padding: "0 16px",
            }}
          />
          <List
            list={[
              {
                icon: (
                  <FaTrash
                    style={{
                      color: "var(--ant-error-color)",
                      fontSize: "16px",
                    }}
                  />
                ),
                label: (
                  <div style={{ color: "var(--ant-error-color)" }}>
                    {t("DeleteImage")}
                  </div>
                ),
                action: handleImageDelete,
              },
            ]}
          />
        </div>
      ) : (
        <UploadImageButton
          state={botSettingsSendInfo}
          setState={setBotSettingsSendInfo}
          buttonLabel="GreetingPhoto"
        />
      )}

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

export default BotSettings;
