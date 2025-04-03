import { Accordion } from "@telegram-apps/telegram-ui";
import { AccordionContent } from "@telegram-apps/telegram-ui/dist/components/Blocks/Accordion/components/AccordionContent/AccordionContent";
import { AccordionSummary } from "@telegram-apps/telegram-ui/dist/components/Blocks/Accordion/components/AccordionSummary/AccordionSummary";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import List from "../../../components/List";
import styles from "../../../styles/item.module.scss";
import styled from "styled-components";
import dayjs from "dayjs";
import { defaultDateAndTimeFormat } from "../../../config/general";
import { useOrdersStore } from "../../../store/orderStore";
import { stringCapitalizer } from "../../../functions/stringCapitalizer";

const StyledAccordionSummary = styled(AccordionSummary)`
  background-color: var(--ant-color-surface);
`;

function OrderAccordion() {
  const [expanded, setExpanded] = useState(true);
  const { t } = useTranslation();
  const orderData = useOrdersStore((state) => state.orderData);
  // const orderData = order;
  const orderRender = orderData?.data;
  return (
    <Accordion
      onChange={function noRefCheck() {
        setExpanded(!expanded);
      }}
      expanded={expanded}
    >
      <StyledAccordionSummary style={{ color: "var(--ant-color-primary)" }}>
        {t("OrderInfo")}
      </StyledAccordionSummary>
      <AccordionContent>
        <List
          style={{ paddingBottom: 0 }}
          listWithHeaderStyle={{ backgroundColor: "var(--ant-color-info-bg)" }}
          list={[
            {
              label: (
                <div className={styles["input-with-label"]}>
                  <div className={styles["helper"]}>{t("OrderNumber")}</div>
                  <div>{orderRender?.id}</div>
                </div>
              ),
            },
            {
              label: (
                <div className={styles["input-with-label"]}>
                  <div className={styles["helper"]}>{t("Status")}</div>
                  <div>{t(stringCapitalizer(orderRender?.status) || "")}</div>
                </div>
              ),
            },
            {
              label: (
                <div className={styles["input-with-label"]}>
                  <div className={styles["helper"]}>{t("Total")}</div>
                  <div>{orderRender?.total} TMT</div>
                </div>
              ),
            },
            {
              label: (
                <div className={styles["input-with-label"]}>
                  <div className={styles["helper"]}>{t("DateAndTime")}</div>
                  <div>
                    {dayjs
                      .unix(orderRender.createdAt!)
                      ?.format(defaultDateAndTimeFormat)}
                  </div>
                </div>
              ),
            },
          ]}
        />
      </AccordionContent>
    </Accordion>
  );
}

export default OrderAccordion;
