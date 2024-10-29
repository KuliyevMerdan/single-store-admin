import List from "../../components/List";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import CategoriesSvg from "../../assets/categories.svg";
import ProductSvg from "../../assets/product.svg";
import OrderSvg from "../../assets/order.svg";
import AnalyticsSvg from "../../assets/analytics.svg";

function DashboardList() {
  const { t } = useTranslation();

  const navigate = useNavigate();
  const handleSelect = (navigateValue: string) => {
    navigate(navigateValue);
  };

  const dashboardList = [
    {
      label: t("Categories"),
      action: () => handleSelect("/categories"),
      icon: <CategoriesSvg />,
    },
    {
      label: t("Products"),
      action: () => handleSelect("/products"),
      icon: <ProductSvg />,
    },
    {
      label: t("Orders"),
      action: () => handleSelect("/orders"),
      icon: <OrderSvg />,
    },
    {
      label: t("Analytics"),
      action: () => handleSelect("/analytics"),
      icon: <AnalyticsSvg />,
    },
  ];

  return <List list={dashboardList} />;
}

export default DashboardList;
