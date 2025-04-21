import React, { useEffect, useState } from "react";
import "@telegram-apps/telegram-ui/dist/styles.css";
import { useOrdersStore } from "../../store/orderStore";
import { Divider, Input, Select, Spin } from "antd";
import { useTranslation } from "react-i18next";
import List from "../../components/List";
import Loader from "../../components/Loader";
import EmptyComponent from "../../components/EmptyComponent";
import OrderEmptyIcon from "../../assets/orderEmptyIcon.svg";
import OrderCard from "../../components/order/OrderCard";
import InfiniteScroll from "react-infinite-scroll-component";
import styles from "../../styles/infiniteScroll.module.scss";
import styled from "styled-components";
import { TOrder } from "../../types/Order";
import containerVariants from "../../config/motionConstants";
import { motion } from "framer-motion";
import { stringCapitalizer } from "../../functions/stringCapitalizer";
// import { orders } from "./data";

const StyledSelect = styled(Select)`
  width: 100%;
  background-color: var(--ant-color-surface);
  margin-bottom: 10px;
  &&:focus {
    border: unset !important;
  }
  & .ant-select-selector {
    background-color: var(--ant-color-surface) !important;
    border: unset !important;
    box-shadow: none !important;
    &:focus {
      border: unset !important;
    }
  }
`;
const Orders: React.FC = () => {
  const { selectedSegment, ordersData, setSegment, fetchOrders } =
    useOrdersStore();
  const { t } = useTranslation();
  const [searchValue, setSearchValue] = useState<{ [status: string]: string }>({
    pending: "",
    accepted: "",
    canceled: "",
    rejected: "",
    completed: "",
  });
  const [debouncedSearchValue, setDebouncedSearchValue] = useState<string>(
    searchValue[selectedSegment]
  );
  const ordersRender = ordersData?.[selectedSegment];
  // const ordersRender = orders?.[selectedSegment];
  const selectOptions = [
    {
      label: t("Pending"),
      value: "pending",
    },
    {
      label: t("Accepted"),
      value: "accepted",
    },
    {
      label: t("Rejected"),
      value: "rejected",
    },
    {
      label: t("Canceled"),
      value: "canceled",
    },
    {
      label: t("Completed"),
      value: "completed",
    },
  ];

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchValue(searchValue[selectedSegment]);
    }, 500);

    return () => {
      clearTimeout(handler);
    };

    //eslint-disable-next-line
  }, [searchValue]);
  useEffect(() => {
    fetchOrders(0, debouncedSearchValue);

    //eslint-disable-next-line
  }, [debouncedSearchValue]);

  const handleSegmentChange = (segment: string) => {
    setSegment(segment);
    localStorage.setItem("orderSelectedSegment", segment);
    if (!ordersData?.[segment]?.data?.length) {
      fetchOrders(0);
    }
  };

  const loadMoreProducts = () => {
    const offset = ordersRender?.data?.length || 0;
    fetchOrders(offset);
  };

  return ordersData?.isLoading ? (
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
                value={searchValue?.[selectedSegment]}
                onChange={(e) =>
                  setSearchValue({
                    ...searchValue,
                    [selectedSegment]: e.target.value,
                  })
                }
                placeholder={`${t("Search")}`}
              />
            ),

            type: "input",
          },
        ]}
        style={{ paddingBottom: 0 }}
      />
      <div
        style={{
          backgroundColor: "var(--ant-color-surface)",
          paddingBottom: "8px",
        }}
      >
        <Divider style={{ margin: 0, padding: "5px 0" }} />
        <StyledSelect
          options={selectOptions}
          onChange={(e) => handleSegmentChange(e as string)}
          value={selectedSegment}
          className={styles["select"]}
          placeholder={t("All")}
        />
        {ordersRender?.data?.length ? <Divider style={{ margin: 0 }} /> : null}
      </div>

      {/* <StyledSegmentedControlContainer>
        {showArrows.left && (
          <ArrowButton onClick={scrollLeft} style={{ left: 0 }}>
            {"<"}
          </ArrowButton>
        )}
        <div
          ref={segmentedControlRef}
          style={{ display: "flex", overflowX: "auto", width: "100%" }}
        >
          <StyledSegmentedControl>
            <SegmentedControlItem
              style={segmentItemStyle("Pending")}
              onClick={() => handleSegmentChange("Pending")}
              selected={selectedSegment === "Pending"}
            >
              {t("Pending")}
            </SegmentedControlItem>
            <SegmentedControlItem
              style={segmentItemStyle("Accepted")}
              onClick={() => handleSegmentChange("Accepted")}
              selected={selectedSegment === "Accepted"}
            >
              {t("Accepted")}
            </SegmentedControlItem>
            <SegmentedControlItem
              style={segmentItemStyle("Rejected")}
              onClick={() => handleSegmentChange("Rejected")}
              selected={selectedSegment === "Rejected"}
            >
              {t("Rejected")}
            </SegmentedControlItem>
            <SegmentedControlItem
              style={segmentItemStyle("Canceled")}
              onClick={() => handleSegmentChange("Canceled")}
              selected={selectedSegment === "Canceled"}
            >
              {t("Canceled")}
            </SegmentedControlItem>
            <SegmentedControlItem
              style={segmentItemStyle("Completed")}
              onClick={() => handleSegmentChange("Completed")}
              selected={selectedSegment === "Completed"}
            >
              {t("Completed")}
            </SegmentedControlItem>
          </StyledSegmentedControl>
        </div>

        {showArrows.right && (
          <ArrowButton onClick={scrollRight} style={{ right: 0 }}>
            {">"}
          </ArrowButton>
        )}
      </StyledSegmentedControlContainer> */}

      {ordersRender?.data?.length ? (
        <div
          id="scroll-div"
          style={{
            height: "calc(100vh - 130px)",
            overflow: "auto",
          }}
        >
          <InfiniteScroll
            dataLength={ordersRender?.data?.length || 0}
            next={loadMoreProducts}
            hasMore={ordersRender.hasMore!}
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
              ""
              // <div
              //   style={{
              //     textAlign: "center",
              //     opacity: 0.2,
              //     fontSize: "12px",
              //     padding: "5px 0",
              //   }}
              // >
              //   {t("ThatsAll")}
              // </div>
            }
          >
            <div className={styles["list-container"]}>
              {ordersRender?.data?.map((order: TOrder, index) => (
                <React.Fragment key={index}>
                  <OrderCard order={order} />
                  {index !== ordersRender?.data?.length - 1 && (
                    <Divider style={{ margin: 0 }} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </InfiniteScroll>
        </div>
      ) : (
        <EmptyComponent
          emptyHeader={t("NoOrders")?.replace(
            "$",
            `"${t(stringCapitalizer(selectedSegment as string) || "")}"`
          )}
          height="50vh"
          icon={<OrderEmptyIcon />}
        />
      )}
    </motion.div>
  );
};

export default Orders;
