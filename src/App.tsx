import { AppRoot } from "@telegram-apps/telegram-ui";
import "@telegram-apps/telegram-ui/dist/styles.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import { ConfigProvider } from "antd";
import { useThemeStore } from "./store/themeStore";
import { useAppHook } from "./hooks/appHook";
import { lazy } from "react";
import Home from "./pages/Home";
import { LazyMotion, domAnimation } from "framer-motion";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
const queryClient = new QueryClient()

const OrderSettings = lazy(() => import("./pages/settings/OrderSettings"));
const Analytics = lazy(() => import("./pages/Analytics"));
const Order = lazy(() => import("./pages/Orders/item"));
const Orders = lazy(() => import("./pages/Orders"));
const ProductsByCategory = lazy(
  () => import("./pages/Products/ProductsByCategory")
);
const Protected = lazy(() => import("./pages/Protected/Protected"));
const Layout = lazy(() => import("./components/Layout/Layout"));
const Shop = lazy(() => import("./pages/Shop"));
const ShopInfo = lazy(() => import("./pages/Shops/ShopInfo"));
const Category = lazy(() => import("./pages/Categories/item"));
const Categories = lazy(() => import("./pages/Categories"));
const Products = lazy(() => import("./pages/Products"));
const Product = lazy(() => import("./pages/Products/item"));
const LanguageSelect = lazy(() => import("./pages/LanguageSelect"));
const NotFound = lazy(() => import("./pages/404"));
const BotSettings = lazy(() => import("./pages/settings/BotSettings"));
const Shops = lazy(() => import("./pages/Shops"));

export const App = () => {
  const theme = useThemeStore((state) => state.theme);
  const { languageL, antTheme } = useAppHook();

  return (
    <LazyMotion features={domAnimation}>
      <QueryClientProvider client={queryClient}>
        <AppRoot appearance={theme}>
          <ConfigProvider locale={languageL} theme={antTheme}>
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Protected outlet={<Layout />} />}>
                  <Route path="/" element={<Home />} />
                  <Route path="/shop" element={<Shop />} />
                  <Route path="/shop/:shopId" element={<ShopInfo />} />
                  <Route path="/categories" element={<Categories />} />
                  <Route path="/categories/:id" element={<Category />} />
                  <Route path="/language" element={<LanguageSelect />} />
                  <Route path="/products" element={<Products />} />
                  <Route path="/products/:id" element={<Product />} />
                  <Route
                    path="/products/byCategory/:categoryId"
                    element={<ProductsByCategory />}
                  />
                  <Route path="/analytics" element={<Analytics />} />
                  <Route path="/orders" element={<Orders />} />
                  <Route path="/orders/:id" element={<Order />} />
                  <Route path="/settings/order" element={<OrderSettings />} />
                  <Route path="/settings/bot" element={<BotSettings />} />
                  <Route path="/shops" element={<Shops />} />
                  <Route path="*" element={<NotFound />} />
                </Route>
              </Routes>
            </BrowserRouter>
          </ConfigProvider>
        </AppRoot>
      </QueryClientProvider>
    </LazyMotion>
  );
};
