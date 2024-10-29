import { Accordion } from "@telegram-apps/telegram-ui";
import { AccordionContent } from "@telegram-apps/telegram-ui/dist/components/Blocks/Accordion/components/AccordionContent/AccordionContent";
import { AccordionSummary } from "@telegram-apps/telegram-ui/dist/components/Blocks/Accordion/components/AccordionSummary/AccordionSummary";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import List from "../../../components/List";
import styles from "../../../styles/item.module.scss";
import styled from "styled-components";
import { useOrdersStore } from "../../../store/orderStore";

const StyledAccordionSummary = styled(AccordionSummary)`
  background-color: var(--ant-color-surface);
`;

function CustomerAccordion() {
  const [expanded, setExpanded] = useState(false);
  const { t } = useTranslation();
  const orderData = useOrdersStore((state) => state.orderData);
  const customerData = orderData?.data;
  return (
    <Accordion
      onChange={function noRefCheck() {
        setExpanded(!expanded);
      }}
      expanded={expanded}
    >
      <StyledAccordionSummary style={{ color: "var(--ant-color-primary)" }}>
        {t("CustomerInfo")}
      </StyledAccordionSummary>
      <AccordionContent>
        <List
          style={{ paddingBottom: 0 }}
          listWithHeaderStyle={{ backgroundColor: "var(--ant-color-info-bg)" }}
          list={[
            {
              label: (
                <div className={styles["input-with-label"]}>
                  <div className={styles["helper"]}>{t("PhoneNumber")}</div>
                  <div>{customerData?.phoneNumber}</div>
                </div>
              ),
            },
            {
              label: (
                <div className={styles["input-with-label"]}>
                  <div className={styles["helper"]}>{t("NameAndSurname")}</div>
                  <div>{customerData?.customerName}</div>
                </div>
              ),
            },
            {
              label: (
                <div className={styles["input-with-label"]}>
                  <div className={styles["helper"]}>{t("Address")}</div>
                  <div>{customerData?.address}</div>
                </div>
              ),
            },
            {
              label: (
                <div className={styles["input-with-label"]}>
                  <div className={styles["helper"]}>{t("Note")}</div>
                  <div>{customerData?.comment}</div>
                </div>
              ),
            },
          ]}
        />
      </AccordionContent>
    </Accordion>
  );
}

export default CustomerAccordion;
