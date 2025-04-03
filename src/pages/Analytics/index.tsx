import List from "../../components/List";
import { useTranslation } from "react-i18next";
import { useAnalyticsStore } from "../../store/analyticsStore";
import { useEffect } from "react";
import { Spin } from "antd";
import containerVariants from "../../config/motionConstants";
import { motion } from "framer-motion";

const Analytics = () => {
  const { t } = useTranslation();

  const loadAnalytics = useAnalyticsStore((state) => state.loadAnalytics);

  const analytics = useAnalyticsStore((state) => state.analytics);

  useEffect(() => {
    loadAnalytics();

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
            actionIcon: analytics?.isLoading ? (
              <Spin />
            ) : (
              analytics?.data?.customer?.count
            ),
          },
        ]}
      />
      <List
        header={t("Orders")}
        list={[
          {
            label: t("TotalOrders"),
            actionIcon: analytics?.isLoading ? (
              <Spin />
            ) : (
              analytics?.data?.order?.count
            ),
          },
        ]}
      />
    </motion.div>
  );
};

export default Analytics;
