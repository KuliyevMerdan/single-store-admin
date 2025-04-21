import { useNavigate, useParams } from "react-router-dom";
import { deleteProduct } from "../../api/productApi";
import List from "../../components/List";
import { useTranslation } from "react-i18next";
import { Image, Input } from "antd";
import { useProductsStore } from "../../store/productStore";
import { MainButton } from "mk-start-sdk/react";

import { useGeneralStore } from "../../store/generalStore";
import {
  darkDisabledButtonColor,
  lightDisabledButtonColor,
} from "../../config/themeConstants";
import { useThemeStore } from "../../store/themeStore";
import { useCallback, useEffect, useRef, useState } from "react";
import WebApp from "mk-start-sdk";
import { filterDataForEdit } from "../../functions/filterDataForEdit";
import TextArea from "antd/es/input/TextArea";
import { IoMdAddCircle } from "react-icons/io";
import { imageUrl } from "../../api";
import defaultImageRu from "../../assets/default_ru.png";
import defaultImageTm from "../../assets/default_tm.png";
import { useUserStore } from "../../store/userStore";
import { Switch } from "@telegram-apps/telegram-ui";
import CategorySelectModal from "./CategorySelectModal";
import styles from "../../styles/item.module.scss";
import Loader from "../../components/Loader";
import containerVariants from "../../config/motionConstants";
import { motion } from "framer-motion";
import { isObject } from "../../functions/isObject";

const Product = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { id } = useParams();
  const [isCategorySelectModalOpen, setIsCategorySelectModalOpen] =
    useState(false);
  const user = useUserStore((state) => state.user);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const theme = useThemeStore((state) => state.theme);
  const primaryColor = useThemeStore((state) => state.primaryColor);
  const isButtonLoading = useGeneralStore((state) => state.isButtonLoading);
  const productSendInfo = useProductsStore((state) => state.productSendInfo);
  const productData = useProductsStore((state) => state.productData);
  const handleSubmit = useProductsStore((state) => state.handleSubmit);
  const getProductById = useProductsStore((state) => state.getProductById);
  const isNew = id === "new";
  const setProductSendInfo = useProductsStore(
    (state) => state.setProductSendInfo
  );
  // const shopId = useShopStaticStore((state) => state.shopData)?.data?.id;

  const isCreateDisabled =
    !productSendInfo?.name?.trim() ||
    !(
      productSendInfo?.price?.toString()?.trim() ||
      !productSendInfo?.publishStatus
    );

  const stateDifferenceObj = filterDataForEdit(productData?.data, {
    ...productSendInfo,
  });
  const isUpdateDisabled = !Object.keys(stateDifferenceObj)?.length;

  const isSaveDisabled = isNew
    ? isCreateDisabled
    : isCreateDisabled || isUpdateDisabled;

  const handleInputChange = (value: any, type: string, e: any) => {
    e.stopPropagation();
    setProductSendInfo({ ...productSendInfo, [type]: value });
  };
  const handleSuccess = useCallback(() => {
    navigate("/products");

    //eslint-disable-next-line
  }, []);
  const handleSubmitButton = () => {
    handleSubmit(
      handleSuccess,
      isNew ? "create" : "update",
      stateDifferenceObj
    );
  };

  useEffect(() => {
    if (id !== "new") {
      getProductById(id!);
    }
    const storageCategoryId = localStorage.getItem("productCategoryId");
    if (storageCategoryId) {
      setProductSendInfo({
        ...productSendInfo,
        categoryId: storageCategoryId,
      });
    }
    // const products = [
    //   {
    //     name: "Alokaziýa Amazonika",
    //     description:
    //       "Adatdan daşary ýaprakly, egzotik görnüşli içerde ösdürilýän ösümlik.",
    //     price: 180,
    //     stock: 20,
    //     discount: 10,
    //   },
    //   {
    //     name: "Pilea Peperomioides",
    //     description:
    //       "Dollar agajy diýip hem tanalýan, kiçijik ýaprakly we aňsat idegi bolan ösümlik.",
    //     price: 100,
    //     stock: 35,
    //     discount: 5,
    //   },
    //   {
    //     name: "Fikus Benjamina",
    //     description:
    //       "Içerde ösdürilýän köp ýaprakly we kök atýan bezeg ösümligi.",
    //     price: 150,
    //     stock: 28,
    //     discount: 8,
    //   },
    //   {
    //     name: "Sansevieria",
    //     description:
    //       "Howany arassalaýan we suwsyz ýaşaýan idegi aňsat ösümlik.",
    //     price: 90,
    //     stock: 60,
    //     discount: 12,
    //   },
    //   {
    //     name: "Zamiokulkas",
    //     description:
    //       "Ýapraklary ýalpyldaýan we uzak wagt suw talap etmeýän ösümlik.",
    //     price: 140,
    //     stock: 25,
    //     discount: 0,
    //   },
    //   {
    //     name: "Begoniýa Rex",
    //     description:
    //       "Göz aldyňy alýan reňkli we şekilli ýaprakly içerde ösdürilýän ösümlik.",
    //     price: 130,
    //     stock: 30,
    //     discount: 15,
    //   },
    //   {
    //     name: "Aspidistra",
    //     description:
    //       "Kölege we suw ýoklugyna çydamly, howany arassalaýan ösümlik.",
    //     price: 110,
    //     stock: 45,
    //     discount: 10,
    //   },
    //   {
    //     name: "Kalateýa Ornata",
    //     description: "Dürli reňklerde ýaprakly tropiki ösümlik.",
    //     price: 170,
    //     stock: 20,
    //     discount: 8,
    //   },
    //   {
    //     name: "Aglaonema",
    //     description: "Bezeg üçin ulanylýan reňkli we şekilli ýaprakly ösümlik.",
    //     price: 160,
    //     stock: 18,
    //     discount: 5,
    //   },
    //   {
    //     name: "Dreçena Marginata",
    //     description:
    //       "Uzyn we dar ýaprakly, idegi aňsat we köplenç içerde saklanylýan ösümlik.",
    //     price: 190,
    //     stock: 15,
    //     discount: 10,
    //   },
    //   {
    //     name: "Filodendron Monstera",
    //     description: "Bezeg üçin giň ýaprakly tropiki ösümlik.",
    //     price: 220,
    //     stock: 12,
    //     discount: 7,
    //   },
    //   {
    //     name: "Çöllük Rosa",
    //     description: "Ýakymly gülli, idegi aňsat süýümsi ösümlik.",
    //     price: 90,
    //     stock: 55,
    //     discount: 10,
    //   },
    //   {
    //     name: "Pothos",
    //     description: "Içerde idegi aňsat we süýrenýän ýaprakly ösümlik.",
    //     price: 75,
    //     stock: 40,
    //     discount: 5,
    //   },
    //   {
    //     name: "Yewşan",
    //     description: "Şypaly, çygly şertlerde ösdürilýän idegi aňsat ösümlik.",
    //     price: 100,
    //     stock: 35,
    //     discount: 0,
    //   },
    //   {
    //     name: "Chlorofytum",
    //     description:
    //       "Ýaşyl we ak zolakly ýapraklary bolan içerde ösdürilýän howany arassalaýan ösümlik.",
    //     price: 80,
    //     stock: 50,
    //     discount: 10,
    //   },
    //   {
    //     name: "Süýrenýän Pileya",
    //     description:
    //       "Galyň we etli ýapraklary bolan içerde idegi aňsat ösümlik.",
    //     price: 120,
    //     stock: 25,
    //     discount: 15,
    //   },
    //   {
    //     name: "Difenbahya",
    //     description:
    //       "Dürli reňklerde ýaprakly, içerde bezeg üçin idegi aňsat ösümlik.",
    //     price: 150,
    //     stock: 22,
    //     discount: 8,
    //   },
    //   {
    //     name: "Palmiýa Kentia",
    //     description: "Uzyn we giň ýaprakly içerde ösdürilýän palma agajy.",
    //     price: 250,
    //     stock: 10,
    //     discount: 5,
    //   },
    //   {
    //     name: "Eşolektyk",
    //     description:
    //       "Gülli we idegi aňsat ösümlik, içerde we daşarda ösdürilip bilner.",
    //     price: 85,
    //     stock: 60,
    //     discount: 10,
    //   },
    //   {
    //     name: "Kölege Gülü",
    //     description:
    //       "Az ýagtylygy talap edýän, idegi aňsat içerde ösdürilýän ösümlik.",
    //     price: 70,
    //     stock: 40,
    //     discount: 0,
    //   },
    // ];

    // // Function to create products from the array
    // const createProductsFromList = async () => {
    //   for (const product of products) {
    //     try {
    //       const formData = new FormData();

    //       // Populate formData based on the product object
    //       formData.append("shopId", "6");
    //       formData.append("name", product.name);
    //       formData.append("description", product.description);
    //       formData.append("price", String(product.price));
    //       formData.append("stock", String(product.stock));
    //       formData.append("discount", String(product.discount));

    //       // Optional image handling (if you have an image field)
    //       // formData.append("image", someImageFile);

    //       await createProduct(formData);
    //       console.log(`Product created: ${product.name}`);
    //     } catch (error) {
    //       console.error(`Error creating product: ${product.name}`, error);
    //     }
    //   }
    // };

    // // Call the function
    // createProductsFromList();

    return () => {
      localStorage.removeItem("productCategoryId");
      setProductSendInfo({
        image: {},
        name: "",
        publishStatus: true,
        saleStatus: false,
      });
    };

    //eslint-disable-next-line
  }, [id]);

  const handleDelete = () => {
    WebApp?.showPopup(
      {
        title: t("ConfirmDeletion"),
        message: t("SureToDelete")?.replace("$", t("Product")),
        buttons: [
          { id: "ok", type: "ok" },
          { id: "cancel", type: "cancel" },
        ],
      },
      async (buttonId) => {
        if (buttonId === "ok") {
          deleteProduct(id!, () => {
            navigate("/products");
          });
        }
      }
    );
  };
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !isSaveDisabled) {
      e.preventDefault();
      handleSubmitButton();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setProductSendInfo({
        ...productSendInfo,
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

  const imageExist = productSendInfo?.image?.serverImage
    ? `${imageUrl}${productSendInfo?.image?.serverImage}`
    : productSendInfo?.image?.localImage
    ? productSendInfo?.image?.localImage
    : "";
  const imgSrc = imageExist
    ? imageExist
    : !isNew
    ? user?.language_code === "ru"
      ? defaultImageRu
      : defaultImageTm
    : "";

  const imagesList = imgSrc
    ? [
        {
          icon: (
            <Image
              src={imgSrc}
              style={{ width: "50px", height: "50px", objectFit: "cover" }}
            />
          ),
          label: (
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div>{t("ProductImage")}</div>
              <div style={{ color: "var(--ant-color-text-secondary)" }}>
                {t("Primary")}
              </div>
            </div>
          ),
          // actionIcon: imageExist ? <FaTimes /> : null,
          // action: () => setProductSendInfo({ ...productSendInfo, image: {} }),
        },
      ]
    : [];
  return productData?.isLoading ? (
    <Loader />
  ) : (
    <motion.div
      variants={containerVariants}
      initial={"hidden"}
      animate={"visible"}
      exit={"exitOut"}
    >
      <List
        list={[
          {
            label: t("Category"),
            action: () => setIsCategorySelectModalOpen(true),
            actionIcon: (
              <div style={{ color: "var(--ant-color-primary" }}>
                {isObject(productSendInfo?.categoryId)
                  ? productSendInfo?.categoryId?.name
                  : t("Add")}
              </div>
            ),
          },
        ]}
      />
      <List
        list={[
          {
            label: (
              <Input
                value={productSendInfo?.name}
                onChange={(e) => handleInputChange(e.target.value, "name", e)}
                placeholder={`${t("Name")} *`}
                onKeyDown={(e) => handleKeyDown(e)}
              />
            ),
            type: "input",
          },

          {
            label: (
              <TextArea
                value={productSendInfo?.description}
                onChange={(e) =>
                  handleInputChange(e.target.value, "description", e)
                }
                autoSize={{ maxRows: 2 }}
                placeholder={`${t("Description")} `}
                variant="borderless"
              />
            ),
            type: "input",
          },
          {
            label: (
              <Input
                value={productSendInfo?.code}
                onChange={(e) => handleInputChange(e.target.value, "code", e)}
                placeholder={`${t("Code")}`}
                onKeyDown={(e) => handleKeyDown(e)}
              />
            ),
            type: "input",
          },
          {
            label: (
              <div className={styles["input-with-label"]}>
                {productSendInfo?.price || productSendInfo?.price === 0 ? (
                  <div className={styles["helper"]}>{t("Price")} *</div>
                ) : null}
                <Input
                  value={productSendInfo?.price}
                  onChange={(e) =>
                    handleInputChange(
                      e.target.value ? +e.target.value : e.target.value,
                      "price",
                      e
                    )
                  }
                  placeholder={`${t("Price")}`}
                  onKeyDown={(e) => handleKeyDown(e)}
                  type="number"
                  onFocus={(e) =>
                    e.target.addEventListener(
                      "wheel",
                      (e) => e.preventDefault(),
                      { passive: false }
                    )
                  }
                  onBlur={(e) =>
                    e.target.removeEventListener("wheel", (e) =>
                      e.preventDefault()
                    )
                  }
                />
              </div>
            ),
            type: "input",
          },
          {
            label: (
              <div className={styles["input-with-label"]}>
                {productSendInfo?.discount ||
                productSendInfo?.discount === 0 ? (
                  <div className={styles["helper"]}>{t("Discount")}</div>
                ) : null}
                <Input
                  value={productSendInfo?.discount}
                  onChange={(e) =>
                    handleInputChange(
                      e.target.value ? +e.target.value : e.target.value,
                      "discount",
                      e
                    )
                  }
                  placeholder={`${t("Discount")}`}
                  onKeyDown={(e) => handleKeyDown(e)}
                  type="number"
                  onFocus={(e) =>
                    e.target.addEventListener(
                      "wheel",
                      (e) => e.preventDefault(),
                      { passive: false }
                    )
                  }
                  onBlur={(e) =>
                    e.target.removeEventListener("wheel", (e) =>
                      e.preventDefault()
                    )
                  }
                />
              </div>
            ),
            type: "input",
          },
          {
            label: (
              <div className={styles["input-with-label"]}>
                {productSendInfo?.stock || productSendInfo?.stock === 0 ? (
                  <div className={styles["helper"]}>{t("Stock")}</div>
                ) : null}
                <Input
                  value={productSendInfo?.stock}
                  onChange={(e) =>
                    handleInputChange(
                      e.target.value ? +e.target.value : e.target.value,
                      "stock",
                      e
                    )
                  }
                  placeholder={`${t("Stock")}`}
                  onKeyDown={(e) => handleKeyDown(e)}
                  type="number"
                  onFocus={(e) =>
                    e.target.addEventListener(
                      "wheel",
                      (e) => e.preventDefault(),
                      { passive: false }
                    )
                  }
                  onBlur={(e) =>
                    e.target.removeEventListener("wheel", (e) =>
                      e.preventDefault()
                    )
                  }
                />
              </div>
            ),
            type: "input",
          },
        ]}
      />

      <List
        list={[
          ...imagesList,
          {
            icon: imageExist ? null : (
              <IoMdAddCircle style={{ color: "var(--ant-color-primary)" }} />
            ),
            label: (
              <div style={{ color: "var(--ant-color-primary)" }}>
                {t(imageExist ? "ChangeImage" : "AddImage")}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={handleFileChange}
                />
              </div>
            ),
            action: triggerImageUpload,
          },
        ]}
      />
      <List
        list={[
          {
            label: t("Publish"),
            actionIcon: (
              <Switch
                checked={productSendInfo?.publishStatus}
                onChange={(e) =>
                  handleInputChange(e.target.checked, "publishStatus", e)
                }
              />
            ),
          },
          {
            label: t("IsNew"),
            actionIcon: (
              <Switch
                checked={productSendInfo?.saleStatus}
                onChange={(e) =>
                  handleInputChange(e.target.checked, "saleStatus", e)
                }
              />
            ),
          },
        ]}
      />
      {!isNew ? (
        <List
          list={[
            {
              label: (
                <div style={{ color: "var(--ant-error-color)" }}>
                  {t("DeleteProduct")}
                </div>
              ),
              action: handleDelete,
            },
          ]}
          style={{ marginTop: "24px" }}
        />
      ) : null}
      <CategorySelectModal
        isOpen={isCategorySelectModalOpen}
        setIsOpen={setIsCategorySelectModalOpen}
      />
      {!isCategorySelectModalOpen && (
        <MainButton
          text={t(isNew ? "CreateProduct" : "Save")}
          onClick={handleSubmitButton}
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
      )}
    </motion.div>
  );
};

export default Product;
