import { useNavigate, useParams } from "react-router-dom";
import {
  createCategory,
  deleteCategory,
  updateCategory,
} from "../../api/categoryApi";
import List from "../../components/List";
import { useTranslation } from "react-i18next";
import { Input } from "antd";
import { useCategoriesStore } from "../../store/categoryStore";
import { MainButton } from "mk-start-sdk/react";

import { useGeneralStore } from "../../store/generalStore";
import {
  darkDisabledButtonColor,
  lightDisabledButtonColor,
} from "../../config/themeConstants";
import { useThemeStore } from "../../store/themeStore";
import { useCallback, useEffect } from "react";
import WebApp from "mk-start-sdk";
import { filterDataForEdit } from "../../functions/filterDataForEdit";
import containerVariants from "../../config/motionConstants";
import { motion } from "framer-motion";

const Category = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { id } = useParams();
  const theme = useThemeStore((state) => state.theme);
  const primaryColor = useThemeStore((state) => state.primaryColor);
  const isButtonLoading = useGeneralStore((state) => state.isButtonLoading);
  const categorySendInfo = useCategoriesStore(
    (state) => state.categorySendInfo
  );
  const categoryData = useCategoriesStore((state) => state.categoryData);
  // const loadCategories = useCategoriesStore((state) => state.loadCategories);
  const isNew = id === "new";
  const setCategorySendInfo = useCategoriesStore(
    (state) => state.setCategorySendInfo
  );
  // const categories = useCategoriesStore((state) => state.categories);

  const isCreateDisabled = !categorySendInfo?.name?.trim();

  const stateDifferenceObj = filterDataForEdit(categoryData?.data, {
    ...categorySendInfo,
  });

  const isUpdateDisabled = !Object.keys(stateDifferenceObj)?.length;

  const isSaveDisabled = isNew
    ? isCreateDisabled
    : isCreateDisabled || isUpdateDisabled;

  const handleInputChange = (value: any, type: string, e: any) => {
    e.stopPropagation();
    setCategorySendInfo({ ...categorySendInfo, [type]: value });
  };
  const handleSuccess = useCallback(() => {
    if (localStorage.getItem("fromCategorySelect")) {
      localStorage.removeItem("fromCategorySelect");
      navigate("/products/new");
    } else {
      navigate("/categories");
    }

    // if (!categories?.data?.length) loadCategories();

    //eslint-disable-next-line
  }, []);
  const handleSubmit = () => {
    if (id === "new") {
      createCategory(handleSuccess);
    } else {
      updateCategory(handleSuccess);
    }
  };

  useEffect(() => {
    return () => {
      setCategorySendInfo({
        name: "",
      });
    };

    //eslint-disable-next-line
  }, [id]);
  // const plantCategories = [
  //   {
  //     name: "Indoor Plants",
  //     description: "Plants that thrive indoors with low or indirect sunlight.",
  //   },
  //   {
  //     name: "Outdoor Plants",
  //     description:
  //       "Plants suited for outdoor environments and direct sunlight.",
  //   },
  //   {
  //     name: "Succulents & Cacti",
  //     description: "Low-maintenance plants that store water in their leaves.",
  //   },
  //   {
  //     name: "Flowering Plants",
  //     description: "Plants that produce colorful and fragrant flowers.",
  //   },
  //   {
  //     name: "Herbs",
  //     description:
  //       "Edible plants used for cooking, such as basil, mint, and rosemary.",
  //   },
  //   {
  //     name: "Air Purifying Plants",
  //     description: "Plants known for improving air quality indoors.",
  //   },
  //   {
  //     name: "Bonsai",
  //     description: "Miniature trees cultivated in containers.",
  //   },
  //   {
  //     name: "Ferns",
  //     description: "Plants with feathery fronds, ideal for shaded areas.",
  //   },
  //   {
  //     name: "Orchids",
  //     description: "Exotic flowering plants that are popular for decoration.",
  //   },
  //   {
  //     name: "Aquatic Plants",
  //     description:
  //       "Plants that grow in water and are used in aquariums or ponds.",
  //   },
  // ];

  // // Function to create products from the array
  // const createCategoriesFromList = async () => {
  //   for (const product of plantCategories) {
  //     try {
  //       // Optional image handling (if you have an image field)
  //       // formData.append("image", someImageFile);

  //       await createCategory(() => {}, product);
  //       console.log(`Product created: ${product.name}`);
  //     } catch (error) {
  //       console.error(`Error creating product: ${product.name}`, error);
  //     }
  //   }
  // };

  // // Call the function
  // createCategoriesFromList();
  //TODO: if product count is not 0 disable deleting
  const handleDelete = () => {
    WebApp?.showPopup(
      {
        title: t("ConfirmDeletion"),
        message: t("SureToDelete")?.replace(
          "$",
          `${t("Category")}: ${categoryData.data.name!}`
        ),
        buttons: [
          { id: "ok", type: "ok" },
          { id: "cancel", type: "cancel" },
        ],
      },
      async (buttonId) => {
        if (buttonId === "ok") {
          deleteCategory(id!, () => {
            navigate("/categories");
          });
        }
      }
    );
  };
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !isSaveDisabled) {
      e.preventDefault();
      handleSubmit();
    }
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
                value={categorySendInfo?.name}
                onChange={(e) => handleInputChange(e.target.value, "name", e)}
                placeholder={`${t("Name")}`}
                onKeyDown={(e) => handleKeyDown(e)}
              />
            ),
            type: "input",
          },
        ]}
        hint={t("EnterCategoryName")}
      />{" "}
      {!isNew ? (
        <List
          list={[
            {
              label: (
                <div style={{ color: "var(--ant-error-color)" }}>
                  {t("DeleteCategory")}
                </div>
              ),
              action: handleDelete,
            },
          ]}
          style={{ marginTop: "24px" }}
        />
      ) : null}
      <MainButton
        text={t(isNew ? "CreateCategory" : "Save")}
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

export default Category;
