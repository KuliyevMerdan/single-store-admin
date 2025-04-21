import { useEffect, useState } from "react";
import { useProductsStore } from "../../store/productStore";
import "@telegram-apps/telegram-ui/dist/styles.css";
import ProductWelcome from "./ProductWelcome";
import { useTranslation } from "react-i18next";
import List from "../../components/List";
import { Input } from "antd";
import { useNavigate } from "react-router-dom";
import Loader from "../../components/Loader";
import { MainButton } from "mk-start-sdk/react";

import { SegmentedControl } from "@telegram-apps/telegram-ui";
import { SegmentedControlItem } from "@telegram-apps/telegram-ui/dist/components/Navigation/SegmentedControl/components/SegmentedControlItem/SegmentedControlItem";
import styled from "styled-components";
import ProductsList from "../../components/ProductsList";
import CategoryList from "../../components/CategoryList";
import { TCategory } from "../../types/category";
import { useCategoriesStore } from "../../store/categoryStore";
import containerVariants from "../../config/motionConstants";
import { motion } from "framer-motion";

export const StyledSegmentedControl = styled(SegmentedControl)`
  && {
    background-color: var(--ant-color-surface);
    border-radius: 0;
    padding: 5px 8px;
  }
  & > *:first-child {
    padding: 3px;
    background-color: var(--ant-color-segment-background);
    border-radius: 40px;
  }
`;

const Products = () => {
  const { products, loadProducts } = useProductsStore();
  const loadCategories = useCategoriesStore((state) => state.loadCategories);

  const [isContinueClicked, setIsContinueClicked] = useState(
    !!products?.data?.length
  );
  const { t } = useTranslation();
  const [searchValue, setSearchValue] = useState("");
  const [debouncedSearchValue, setDebouncedSearchValue] = useState(searchValue);
  const navigate = useNavigate();
  const [segment, setSegment] = useState(
    localStorage.getItem("productsSegment") || "all"
  );
  const [searchChanged, setSearchChanged] = useState(true);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchValue(searchValue);
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [searchValue]);

  const handleProductSelect = (id: number | string) => {
    navigate(`/products/${id}`);
  };
  const handleCategorySelect = (category: TCategory) => {
    navigate(`/products/byCategory/${category?.id}`);
  };

  const handleSegmentChange = (newSegment: string) => {
    setSegment(newSegment);
    localStorage.setItem("productsSegment", newSegment);
  };

  useEffect(() => {
    loadProducts(0, searchValue);
    loadCategories(0, searchValue);

    //eslint-disable-next-line
  }, []);
  //TODO: if no products show empty
  return products?.isLoading ? (
    <Loader />
  ) : (
    <>
      {!products?.data?.length && !isContinueClicked && !searchChanged ? (
        <ProductWelcome setIsContinueClicked={setIsContinueClicked} />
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
            ]}
            style={{ paddingBottom: 0 }}
          />
          <StyledSegmentedControl>
            <SegmentedControlItem
              onClick={() => handleSegmentChange("all")}
              selected={segment === "all"}
              style={{
                backgroundColor:
                  segment === "all"
                    ? "var(--ant-color-surface)"
                    : "transparent",
              }}
            >
              {t("AllProducts")}
            </SegmentedControlItem>
            <SegmentedControlItem
              onClick={() => handleSegmentChange("other")}
              selected={segment === "other"}
              style={{
                backgroundColor:
                  segment === "other"
                    ? "var(--ant-color-surface)"
                    : "transparent",
              }}
            >
              {t("ByCategories")}
            </SegmentedControlItem>
          </StyledSegmentedControl>

          <MainButton
            text={t("AddProduct")}
            onClick={() => handleProductSelect("new")}
          />

          <div
            id="scroll-div"
            style={{ height: "calc(100vh - 130px)", overflow: "auto" }}
          >
            {segment === "all" ? (
              <ProductsList
                searchValue={debouncedSearchValue}
                searchChanged={searchChanged}
              />
            ) : (
              <CategoryList
                renderedIn="products"
                searchValue={debouncedSearchValue}
                handleCategorySelect={handleCategorySelect}
                searchChanged={searchChanged}
              />
            )}
          </div>
        </motion.div>
      )}
    </>
  );
};

export default Products;
