import List from "../../components/List";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import OrderSettingsSvg from "../../assets/orderSettings.svg";
import BotSettingsSvg from "../../assets/bot.svg";

function SettingsList() {
  const { t } = useTranslation();

  const navigate = useNavigate();
  const handleSelect = (navigateValue: string) => {
    navigate(navigateValue);
  };

  const dashboardList = [
    {
      label: t("OrderSettings"),
      action: () => handleSelect("/settings/order"),
      icon: <OrderSettingsSvg />,
    },
    {
      label: t("BotSettings"),
      action: () => handleSelect("/settings/bot"),
      icon: <BotSettingsSvg />,
    },
  ];

  return <List list={dashboardList} />;
}

export default SettingsList;
