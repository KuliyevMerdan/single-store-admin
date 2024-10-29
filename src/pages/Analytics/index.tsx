import List from "../../components/List";
import { useTranslation } from "react-i18next";
import { useAnalyticsStore } from "../../store/analyticsStore";
import { useEffect } from "react";
import { Spin } from "antd";
import containerVariants from "../../config/motionConstants";
import { motion } from "framer-motion";

const Analytics = () => {
  const { t } = useTranslation();

  const loadProductAnalytics = useAnalyticsStore(
    (state) => state.loadProductAnalytics
  );
  const loadOrderAnalytics = useAnalyticsStore(
    (state) => state.loadOrderAnalytics
  );
  const loadCustomerAnalytics = useAnalyticsStore(
    (state) => state.loadCustomerAnalytics
  );

  // const productAnalytics = useAnalyticsStore((state) => state.productAnalytics);
  const orderAnalytics = useAnalyticsStore((state) => state.orderAnalytics);
  const customerAnalytics = useAnalyticsStore(
    (state) => state.customerAnalytics
  );

  useEffect(() => {
    loadProductAnalytics();
    loadCustomerAnalytics();
    loadOrderAnalytics();

    //eslint-disable-next-line
  }, []);

  return (
    <motion.div
      variants={containerVariants}
      initial={"hidden"}
      animate={"visible"}
      exit={"exitOut"}
    >
      <List
        header={t("Customers")}
        list={[
          {
            label: t("TotalCustomers"),
            actionIcon: customerAnalytics?.isLoading ? (
              <Spin />
            ) : (
              customerAnalytics?.data?.count
            ),
          },
        ]}
      />
      <List
        header={t("Orders")}
        list={[
          {
            label: t("TotalOrders"),
            actionIcon: orderAnalytics?.isLoading ? (
              <Spin />
            ) : (
              orderAnalytics?.data?.count
            ),
          },
        ]}
      />
    </motion.div>
  );
};

export default Analytics;
