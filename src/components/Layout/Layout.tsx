import { Outlet, useLocation, useNavigate } from "react-router-dom";
import styles from "../../styles/layout.module.scss";
import { Content } from "antd/es/layout/layout";
import { Suspense } from "react";
import { useThemeStore } from "../../store/themeStore";
import Loader from "../Loader";
import {
  darkBackgroundColor,
  lightBackgroundColor,
} from "../../config/themeConstants";
import { useShopStaticStore } from "../../store/shopStore";
import { BackButton } from 'mk-start-sdk/react';

const Layout = () => {
  const theme = useThemeStore((state) => state.theme);
  const pathname = useLocation()?.pathname;
  const shopData = useShopStaticStore((state) => state.shopData);
  const navigate = useNavigate();

  const baseRoutes = [
    "/",
    "/products",
    "/categories",
    "/orders",
    "/shop",
    "/analytics",
    "/shops"
  ];

  const handleBackButton = () => {
    if (baseRoutes.includes(pathname)) {
      navigate("/", { replace: true }); // Navigate to home if at a base route
    } else {
      window.history.back(); // Default back behavior for other cases
    }
  };
  return (
    <>
      <Suspense
        fallback={
          <div
            style={{
              height: "100vh",
              backgroundColor:
                theme === "dark" ? darkBackgroundColor : lightBackgroundColor,
            }}
          >
            <Loader />
          </div>
        }
      >
        <Content className={styles["content"]}>
          <div className={styles["layout"]}>
            {pathname !== "/" &&
            (pathname !== "/shop" || shopData?.data?.id !== "new") ? (
              <BackButton onClick={handleBackButton} />
            ) : null}
            <Outlet />
          </div>
        </Content>
      </Suspense>
    </>
  );
};

export default Layout;
