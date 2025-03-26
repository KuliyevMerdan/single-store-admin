import { useEffect, useMemo } from "react";
import "@telegram-apps/telegram-ui/dist/styles.css";
import { useTranslation } from "react-i18next";
import { Spin } from "antd";
import InfiniteScroll from "react-infinite-scroll-component";
import { useCategoriesStore } from "../store/categoryStore";
import { TCategory } from "../types/category";
import List from "./List";
import EmptyComponent from "./EmptyComponent";

const CategoryList = ({
  searchValue = "",
  handleCategorySelect,
  searchChanged,
  renderedIn = "categories",
}: {
  searchValue?: string;
  handleCategorySelect: (category: TCategory) => void;
  searchChanged: boolean;
  renderedIn?: string;
}) => {
  const { categories, loadCategories } = useCategoriesStore();

  const { t } = useTranslation();

  useEffect(() => {
    if (searchChanged) {
      loadCategories(0, searchValue);
    }

    //eslint-disable-next-line
  }, [searchValue]);

  const loadMoreCategories = () => {
    const offset = categories?.data?.length || 0;
    loadCategories(offset, searchValue);
  };

  const categoriesList = useMemo(() => {
    console.log(categories);
    //TODO: if the category list is displayed in products by category filter it and add productCount as action icon
    return categories?.data?.map((category: TCategory) => {
      return {
        label: category.name,
        action: () => handleCategorySelect(category),
        actionIcon: renderedIn === "products" ? category?.productCount : null,
      };
    });

    //eslint-disable-next-line
  }, [categories]);

  return categories?.data?.length ? (
    <>
      <InfiniteScroll
        dataLength={categories?.data?.length || 0}
        next={loadMoreCategories}
        hasMore={categories.hasMore!}
        loader={
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              padding: "10px",
              width: "100%",
            }}
          >
            <Spin />
          </div>
        }
        scrollableTarget="scroll-div"
        style={{ background: "var(--ant-color-surface)" }}
        endMessage={
          <div
            style={{
              textAlign: "center",
              opacity: 0.2,
              fontSize: "12px",
              padding: "5px 0",
            }}
          >
            {t("ThatsAll")}
          </div>
        }
      >
        <List list={[...categoriesList]} />
      </InfiniteScroll>
    </>
  ) : (
    <EmptyComponent emptyHeader={t("NoCategories")} height="50vh" />
  );
};

export default CategoryList;
