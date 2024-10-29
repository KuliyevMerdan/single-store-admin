import React, { useEffect } from "react";
import "@telegram-apps/telegram-ui/dist/styles.css";
import { useOrdersStore } from "../../../store/orderStore";
import Loader from "../../../components/Loader";
import { useNavigate, useParams } from "react-router-dom";
import styles from "../../../styles/order.module.scss";
import CustomerAccordion from "./CustomerAccordion";
import OrderAccordion from "./OrderAccordion";
import { Divider, message } from "antd";
import ItemsAccordion from "./ItemsAccordion";
import { Button } from "@telegram-apps/telegram-ui";
import { useTranslation } from "react-i18next";
import { handleStatusChange } from "../../../api/orderApi";
import containerVariants from "../../../config/motionConstants";
import { motion } from "framer-motion";
import { useGeneralStore } from "../../../store/generalStore";

const Order: React.FC = () => {
  const fetchOrderData = useOrdersStore((state) => state.fetchOrderData);
  const orderData = useOrdersStore((state) => state.orderData);
  const { id } = useParams();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const isButtonLoading = useGeneralStore((state) => state.isButtonLoading);

  const handleSuccess = (messageValue: string) => {
    message.success(t(messageValue));

    navigate("/orders");
  };

  useEffect(() => {
    fetchOrderData(id!);

    //eslint-disable-next-line
  }, [id]);

  //TODO: handle deleted product design
  //TODO: handle accept, reject,complete put loading and refetch order

  return orderData?.isLoading ? (
    <Loader />
  ) : (
    <>
      <motion.div
        variants={containerVariants}
        initial={"hidden"}
        animate={"visible"}
        exit={"exitOut"}
        className={styles["order-container"]}
        style={{
          marginBottom:
            orderData?.data?.status === "pending" ||
            orderData?.data?.status === "accepted"
              ? "58px"
              : 0,
        }}
      >
        <OrderAccordion />
        <Divider style={{ margin: 0 }} />
        <CustomerAccordion />
        <ItemsAccordion />
      </motion.div>
      {orderData?.data?.status === "pending" ? (
        <div className={styles["buttons"]}>
          <Button
            onClick={() =>
              handleStatusChange(orderData.data.id!, "reject", "reject", () =>
                handleSuccess("OrderRejectedSuccessfully")
              )
            }
            mode="filled"
            style={{ backgroundColor: "#92001E" }}
            loading={isButtonLoading?.reject}
          >
            {t("RejectOrder")}
          </Button>
          <Button
            onClick={() =>
              handleStatusChange(orderData.data.id!, "accept", "accept", () =>
                handleSuccess("OrderAcceptedSuccessfully")
              )
            }
            mode="filled"
            loading={isButtonLoading?.accept}
          >
            {t("AcceptOrder")}
          </Button>
        </div>
      ) : orderData?.data?.status === "accepted" ? (
        <div
          className={styles["buttons"]}
          style={{ gridTemplateColumns: "1fr" }}
        >
          <Button
            onClick={() =>
              handleStatusChange(orderData.data.id!, "complete", "ok", () =>
                handleSuccess("OrderCompletedSuccessfully")
              )
            }
            mode="filled"
            loading={isButtonLoading?.ok}
          >
            {t("CompleteOrder")}
          </Button>
        </div>
      ) : null}
    </>
  );
};

export default Order;
