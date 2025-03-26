import React, { useEffect } from "react";
import { useProductsStore } from "../store/productStore";
import "@telegram-apps/telegram-ui/dist/styles.css";
import { useTranslation } from "react-i18next";
import { Divider, Spin } from "antd";
import InfiniteScroll from "react-infinite-scroll-component";
import styles from "../styles/infiniteScroll.module.scss";
import ProductCard from "./ProductCard";
import { useParams } from "react-router-dom";
import EmptyComponent from "./EmptyComponent";

const ProductsList = ({
  searchValue,
  searchChanged,
}: {
  searchValue: string;
  searchChanged?: boolean;
}) => {
  const { categoryId } = useParams();
  const { products, productsByCategory, loadProducts, loadProductsByCategory } =
    useProductsStore();
  const productsRender = categoryId ? productsByCategory : products;
  const fetchProducts = categoryId
    ? (offset: number) =>
        loadProductsByCategory(categoryId, offset, searchValue)
    : (offset: number) => loadProducts(offset, searchValue);

  const { t } = useTranslation();

  useEffect(() => {
    if (searchChanged) {
      fetchProducts(0);
    }

    //eslint-disable-next-line
  }, [searchValue]);

  const loadMoreProducts = () => {
    const offset = productsRender?.data?.length || 0;
    fetchProducts(offset);
  };

  return productsRender?.data?.length ? (
    <>
      <InfiniteScroll
        dataLength={productsRender?.data?.length || 0}
        next={loadMoreProducts}
        hasMore={productsRender.hasMore!}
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
        <div className={styles["list-container"]}>
          {productsRender?.data?.map((item, index) => (
            <React.Fragment key={index}>
              <ProductCard product={item} />
              {index !== productsRender?.data?.length - 1 && (
                <Divider style={{ margin: 0 }} />
              )}
            </React.Fragment>
          ))}
        </div>
      </InfiniteScroll>
    </>
  ) : (
    <EmptyComponent emptyHeader={t("NoProducts")} height="50vh" />
  );
};

export default ProductsList;
