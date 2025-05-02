import { useShopStaticStore, useShopStore } from "../../store/shopStore";
import { useNavigate } from "react-router-dom";
import "@telegram-apps/telegram-ui/dist/styles.css";
import { useTranslation } from "react-i18next";
import { useEffect, useRef, useState } from "react";
import styles from "../../styles/shop.module.scss";
import { MdOutlineAddAPhoto } from "react-icons/md";
import List from "../../components/List";
import defaultBgImg from "../../assets/shop_background_placeholder.png";
import TextArea from "antd/es/input/TextArea";
import { Input, message, Switch } from "antd";
import { MainButton } from "mk-start-sdk/react";

import { useGeneralStore } from "../../store/generalStore";
import { useThemeStore } from "../../store/themeStore";
import {
  darkDisabledButtonColor,
  lightDisabledButtonColor,
} from "../../config/themeConstants";
import { imageUrl } from "../../api";
import WebApp from "mk-start-sdk";
import { deleteShop } from "../../api/shopApi";
import { filterDataForEdit } from "../../functions/filterDataForEdit";
import ShopWelcome from "./ShopWelcome";
import WorkingHours from "./workingHours";
import Loader from "../../components/Loader";
import containerVariants from "../../config/motionConstants";
import { motion } from "framer-motion";
import LocationModal from "../../components/LocationModal";
import { GrLocation } from "react-icons/gr";
import { TLocation, TShopStatus } from "../../types/shop";
import StatusModal from "./Status";
// import { FaLocationDot } from "react-icons/fa6";
import { getTranslation } from '../../functions/getTranslation';

const Shop = () => {
  const { handleSubmit, shopSendInfo, setShopSendInfo, shopStatuses, fetchShopStatuses, updateShopStatus, usernameError } = useShopStore();
  const [statusModal, setStatusModal] = useState(false);

  const setShopData = useShopStaticStore((state) => state.setShopData);
  const { t, i18n } = useTranslation();
  const shopData = useShopStaticStore((state) => state.shopData);
  const isNew = shopData?.data?.id === "new";
  const isWorkHourModalOpen = useShopStore(
    (state) => state.isWorkHourModalOpen
  );

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isContinueClicked, setIsContinueClicked] = useState(!isNew);
  const isButtonLoading = useGeneralStore((state) => state.isButtonLoading);
  const primaryColor = useThemeStore((state) => state.primaryColor);
  const theme = useThemeStore((state) => state.theme);
  const setIsLocationModalOpen = useGeneralStore(
    (state) => state.setIsLocationModalOpen
  );
  const isLocationModalOpen = useGeneralStore(
    (state) => state.isLocationModalOpen
  );

  const handleOpenLocationModal = () => {
    setIsLocationModalOpen(true);
  };

  // const handleSelectLocation = (lat: number, lng: number) => {
  //   setSelectedLocation({ lat, lng });
  // };

  const stateDifferenceObj = filterDataForEdit(shopData?.data, {
    ...shopSendInfo,
  });

  const isUpdateDisabled = !Object.keys(stateDifferenceObj)?.length;

  const isCreateDisabled =
    !shopSendInfo?.shopName?.trim() || !shopSendInfo?.description?.trim();
  const isSaveDisabled = isNew
    ? isCreateDisabled
    : isCreateDisabled || isUpdateDisabled;

  const navigate = useNavigate();

  const imgSrc = shopSendInfo?.image?.serverImage
    ? `${imageUrl}${shopSendInfo?.image?.serverImage}`
    : shopSendInfo?.image?.localImage
    ? shopSendInfo?.image?.localImage
    : defaultBgImg;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setShopSendInfo({
        ...shopSendInfo,
        image: { localImage: URL.createObjectURL(file), imageUpload: file },
      });
    }
  };

  const triggerImageUpload = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
      fileInputRef.current.click();
    }
  };
  const handleShopSubmit = () => {
    handleSubmit(
      () => {
        navigate("/");
      },
      isNew ? "create" : "update",
      stateDifferenceObj
    );
  };

  const handleInputChange = (value: any, type: string, e?: any) => {
    e?.stopPropagation();
    console.log("value", value);
    setShopSendInfo({ ...shopSendInfo, [type]: value });
  };

  useEffect(() => {
    fetchShopStatuses();
    if (Object?.values(shopData?.data)?.length) {
      setShopSendInfo(shopData?.data);
    }

    //eslint-disable-next-line
  }, []);

  const handleLocationValues = (location: TLocation, address: string) => {
    setShopSendInfo({ ...shopSendInfo, location, address });
  };

  const handleStatusChange = (status: TShopStatus) => {
    WebApp.showConfirm(t('AreYouSure'), (confirmed) => {
      if (confirmed) {
        console.log(status);
        updateShopStatus(
          shopData.data.id,
          status,
          () => {
            message.success(t("StatusUpdated"));
            setStatusModal(false);
          }
        );
      }
    })
  }

  const handleDelete = () => {
    WebApp?.showPopup(
      {
        title: t("ConfirmDeletion"),
        message: t("SureToDelete")?.replace("$", t("Category")),
        buttons: [
          { id: "ok", type: "ok" },
          { id: "cancel", type: "cancel" },
        ],
      },
      async (buttonId) => {
        if (buttonId === "ok") {
          deleteShop(() => {
            setIsContinueClicked(false);
            const initialShopData = {
              id: "new",
              shopName: "",
              description: "",
              location: {},
            };
            setShopSendInfo(initialShopData);
            setShopData({
              data: initialShopData,
              isLoading: false,
              isError: false,
            });
            navigate("/");
          });
        }
      }
    );
  };

  return shopData?.isLoading ? (
    <Loader />
  ) : isContinueClicked ? (
    <motion.div
      variants={containerVariants}
      initial={"hidden"}
      animate={"visible"}
      exit={"exitOut"}
      className={styles["shop-container"]}
    >
      <img src={imgSrc} className={styles["profile-image"]} />
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={handleFileChange}
      />
      <List
        list={[
          {
            icon: (
              <MdOutlineAddAPhoto
                style={{ color: "var(--ant-color-primary)" }}
              />
            ),
            label: (
              <div style={{ color: "var(--ant-color-primary)" }}>
                {t(
                  shopSendInfo?.image?.serverImage ||
                    shopSendInfo?.image?.localImage
                    ? "ChangeCoverPhoto"
                    : "UploadCoverPhoto"
                )}
              </div>
            ),
            action: triggerImageUpload,
          },
        ]}
      />
      <List
        header={t("Profile")}
        list={[
          {
            label: (
              <Input
                value={shopSendInfo?.shopName}
                onChange={(e) =>
                  handleInputChange(e.target.value, "shopName", e)
                }
                className={styles["input"]}
                placeholder={`${t("ShopName")} *`}
              />
            ),

            type: "input",
          },

          {
            label: (
              <TextArea
                value={shopSendInfo?.description}
                onChange={(e) =>
                  handleInputChange(e.target.value, "description", e)
                }
                className={styles["input"]}
                autoSize={{ maxRows: 2 }}
                placeholder={`${t("Description")} *`}
                variant="borderless"
              />
            ),
            type: "input",
          },
          {
            label: (
              <Input
                disabled={true}
                value={
                  shopSendInfo?.phoneNumber ||
                  WebApp?.initDataUnsafe?.user?.phone
                }
                onChange={(e) =>
                  handleInputChange(e.target.value, "phoneNumber", e)
                }
                className={styles["input"]}
                placeholder={`${t("PhoneNumber")}`}
              />
            ),

            type: "input",
          },
          // {
          //   label: (
          //     <>
          //       <div>{shopSendInfo?.location?.address}</div>
          //       <Button onClick={handleOpenLocationModal}>
          //         Choose Location
          //       </Button>
          //       <LocationModal
          //         onSelectLocation={(location) =>
          //           handleInputChange(location, "location")
          //         }
          //       />
          //     </>
          //   ),

          //   type: "input",
          // },
        ]}
      />
      <>
        {/* <Button onClick={handleOpenLocationModal}>Choose Location</Button> */}
        <LocationModal onSelectLocation={handleLocationValues} />
      </>
      <List
        list={[
          {
            label: (
              <>
                <div style={{ color: "var(--ant-color-primary" }}>
                  {t("Username")}
                </div>
                {usernameError && (
                  <div style={{ color: "var(--ant-error-color)", fontSize: "12px" }}>
                    {t("UsernameShouldBeAdded")}
                  </div>
                )}
              </>
            ),
            actionIcon: WebApp?.initDataUnsafe?.user?.username,
          },
        ]}
      />
      <List
        list={[
          {
            label: (
              <div style={{ color: "var(--ant-color-primary)" }}>
                {t("ChooseLocation")}
              </div>
            ),
            icon: (
              <GrLocation
                style={{
                  color: "var(--ant-color-primary)",
                  fontSize: "24px",
                }}
              />
            ),
            action: () => handleOpenLocationModal(),
          },
          {
            label: (
              <TextArea
                value={shopSendInfo?.address}
                onChange={(e) =>
                  handleInputChange(e.target.value, "address", e)
                }
                className={styles["input"]}
                autoSize={{ maxRows: 2 }}
                placeholder={`${t("Location")}`}
                variant="borderless"
              />
            ),
            type: "input",
          },
        ]}
      />
      {!isNew ? (
        <>
          <WorkingHours />
          <List
            list={[
              {
                label: "Is active",
                actionIcon: (
                  <div
                    style={{ padding: "5px 0px" }}
                  >
                    <Switch
                      checked={shopSendInfo?.isActive}
                    />
                  </div>
                ),
                action: () => {
                  handleInputChange(!shopSendInfo?.isActive, "isActive", null);
                },
              },
              {
                label: (
                  <StatusModal
                    isOpen={statusModal}
                    setIsOpen={setStatusModal}
                    active={shopData?.data?.status?.id}
                    statuses={shopStatuses ?? []}
                    onChange={handleStatusChange}
                  />
                ),
                actionIcon: <span style={{ textTransform: "capitalize", }}>{getTranslation(shopData.data?.status, "name", i18n.language)}</span>,
                action: () => setStatusModal(true),
              },
              {
                label: (
                  <div style={{ color: "var(--ant-error-color)" }}>
                    {t("DeleteShop")}
                  </div>
                ),
                action: handleDelete,
              },
            ]}
            style={{ marginTop: "16px" }}
          />
        </>
      ) : null}
      {!isWorkHourModalOpen && !isLocationModalOpen ? (
        <MainButton
          text={t(isNew ? "CreateShop" : "Save")}
          onClick={() => {
            handleShopSubmit();
          }}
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
      ) : null}
    </motion.div>
  ) : (
    <ShopWelcome setIsContinueClicked={setIsContinueClicked} />
  );
};

export default Shop;
