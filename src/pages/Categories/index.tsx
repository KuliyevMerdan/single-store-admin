import { useEffect, useState } from "react";
import { useCategoriesStore } from "../../store/categoryStore";
import "@telegram-apps/telegram-ui/dist/styles.css";
import CategoryWelcome from "./CategoryWelcome";
import { useTranslation } from "react-i18next";
import List from "../../components/List";
import { IoMdAddCircle } from "react-icons/io";
import { Input } from "antd";
import { useNavigate } from "react-router-dom";
import { TCategory } from "../../types/category";
import Loader from "../../components/Loader";
import styles from "../../styles/infiniteScroll.module.scss";
import CategoryList from "../../components/CategoryList";
import containerVariants from "../../config/motionConstants";
import { motion } from "framer-motion";

const Categories = () => {
  const { categories } = useCategoriesStore();
  const [isContinueClicked, setIsContinueClicked] = useState(
    !!categories?.data?.length
  );
  const { t } = useTranslation();
  const [searchValue, setSearchValue] = useState("");
  const [searchChanged, setSearchChanged] = useState(false);
  const [debouncedSearchValue, setDebouncedSearchValue] = useState(searchValue);
  const navigate = useNavigate();
  const setCategorySendInfo = useCategoriesStore(
    (state) => state.setCategorySendInfo
  );
  const loadCategories = useCategoriesStore((state) => state.loadCategories);
  const setCategoryData = useCategoriesStore((state) => state.setCategoryData);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchValue(searchValue);
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [searchValue]);

  useEffect(() => {
    loadCategories(0, searchValue);

    //eslint-disable-next-line
  }, []);

  const handleCategorySelect = (category: any) => {
    if (category !== "new") {
      setCategorySendInfo(category as TCategory);
      setCategoryData({
        data: category as TCategory,
        isLoading: false,
        isError: false,
      });
      navigate(`/categories/${(category as TCategory)?.id}`);
    } else {
      navigate(`/categories/new`);
    }
  };
  console.log(categories);

  return categories?.isLoading ? (
    <Loader />
  ) : (
    <>
      {!categories?.data?.length && !isContinueClicked && !searchChanged ? (
        <CategoryWelcome setIsContinueClicked={setIsContinueClicked} />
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
                label: (
                  <Input
                    value={searchValue}
                    onChange={(e) => {
                      setSearchValue(e.target.value);
                      setSearchChanged(true);
                    }}
                    placeholder={`${t("Search")}`}
                  />
                ),

                type: "input",
              },
              {
                icon: (
                  <IoMdAddCircle
                    style={{ color: "var(--ant-color-primary)" }}
                  />
                ),
                label: (
                  <div style={{ color: "var(--ant-color-primary)" }}>
                    {t("AddCategory")}
                  </div>
                ),
                action: () => handleCategorySelect("new"),
              },
            ]}
            style={{ paddingBottom: 0 }}
          />
          <div id="scroll-div" className={styles["scroll-div"]}>
            <CategoryList
              searchValue={debouncedSearchValue}
              handleCategorySelect={handleCategorySelect}
              searchChanged={searchChanged}
            />
          </div>
        </motion.div>
      )}
    </>
  );
};

export default Categories;
