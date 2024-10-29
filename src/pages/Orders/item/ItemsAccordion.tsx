import { Accordion } from "@telegram-apps/telegram-ui";
import { AccordionContent } from "@telegram-apps/telegram-ui/dist/components/Blocks/Accordion/components/AccordionContent/AccordionContent";
import { AccordionSummary } from "@telegram-apps/telegram-ui/dist/components/Blocks/Accordion/components/AccordionSummary/AccordionSummary";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
// import { useOrdersStore } from "../../../store/orderStore";
import styled from "styled-components";
import OrderProductCard from "./OrderProductCard";
import { Divider } from "antd";
import { useOrdersStore } from "../../../store/orderStore";

const StyledAccordionSummary = styled(AccordionSummary)`
  background-color: var(--ant-color-surface);
`;

function ItemsAccordion() {
  const [expanded, setExpanded] = useState(false);
  const { t } = useTranslation();
  const orderData = useOrdersStore((state) => state.orderData);
  const items = orderData?.data?.items;
  //   const customerData=orderData?.data?.customerData

  return (
    <Accordion
      onChange={function noRefCheck() {
        setExpanded(!expanded);
      }}
      expanded={expanded}
    >
      <StyledAccordionSummary style={{ color: "var(--ant-color-primary)" }}>
        {t("Products")}
      </StyledAccordionSummary>
      <AccordionContent style={{ backgroundColor: "var(--ant-color-info-bg)" }}>
        <div>
          {items?.map((item, index) => (
            <React.Fragment key={index}>
              <OrderProductCard product={item} />
              {index !== items?.length - 1 && <Divider style={{ margin: 0 }} />}
            </React.Fragment>
          ))}
        </div>
      </AccordionContent>
    </Accordion>
  );
}

export default ItemsAccordion;
