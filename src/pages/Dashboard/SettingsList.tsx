import List from "../../components/List";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import OrderSettingsSvg from "../../assets/orderSettings.svg";
import BotSettingsSvg from "../../assets/bot.svg";
import Shop from "../../assets/shop.svg";
import { useUserStore } from "../../store/userStore";

function SettingsList() {
  const { t } = useTranslation();
  const { userCredentials } = useUserStore();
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

  const adminList = [...dashboardList, {
    label: t("Shops"),
    action: () => handleSelect("/shops"),
    icon: <Shop />,
  },];

  return <List list={userCredentials.data.isModerator ? adminList : dashboardList} />;
}

export default SettingsList;
