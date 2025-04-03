import { Cell } from "@telegram-apps/telegram-ui";
import dayjs from "dayjs";
import { defaultDateAndTimeFormat } from "../../config/general";
import { FaChevronRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { TOrder } from "../../types/Order";

function OrderCard({ order }: { order: TOrder }) {
  const navigate = useNavigate();
  const { t } = useTranslation();
  return (
    <Cell
      className="cell"
      after={<FaChevronRight />}
      subtitle={
        <div style={{ fontSize: "12px" }}>
          {dayjs.unix(order.createdAt!)?.format(defaultDateAndTimeFormat)}
        </div>
      }
      onClick={() => navigate(`/orders/${order?.id}`)}
    >
      {`${t("Order")} #${order.id}`}
    </Cell>
  );
}

export default OrderCard;
