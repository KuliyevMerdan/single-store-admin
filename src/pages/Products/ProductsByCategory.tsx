import { useEffect, useState } from "react";
import { useProductsStore } from "../../store/productStore";
import "@telegram-apps/telegram-ui/dist/styles.css";
import { useTranslation } from "react-i18next";
import List from "../../components/List";
import { Input } from "antd";
import { useNavigate, useParams } from "react-router-dom";
import Loader from "../../components/Loader";
import { MainButton } from "mk-start-sdk/react";

import ProductsList from "../../components/ProductsList";
import containerVariants from "../../config/motionConstants";
import { motion } from "framer-motion";

const ProductsByCategory = () => {
  const { categoryId } = useParams();
  const { productsByCategory, loadProductsByCategory } = useProductsStore();

  const { t } = useTranslation();
  const [searchValue, setSearchValue] = useState("");
  const [debouncedSearchValue, setDebouncedSearchValue] = useState(searchValue);
  const navigate = useNavigate();
  const [searchChanged, setSearchChanged] = useState(false);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchValue(searchValue);
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [searchValue]);

  const handleProductSelect = (id: number | string) => {
    localStorage.setItem("productCategoryId", categoryId!);
    navigate(`/products/${id}`);
  };

  useEffect(() => {
    loadProductsByCategory(categoryId!, 0, searchValue);

    //eslint-disable-next-line
  }, []);
  return productsByCategory?.isLoading ? (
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

      <MainButton
        text={t("AddProduct")}
        onClick={() => handleProductSelect("new")}
      />

      <div
        id="scroll-div"
        style={{ height: "calc(100vh - 70px)", overflow: "auto" }}
      >
        <ProductsList
          searchValue={debouncedSearchValue}
          searchChanged={searchChanged}
        />
      </div>
    </motion.div>
  );
};

export default ProductsByCategory;
