import { useTranslation } from "react-i18next";
import BannerSection from "../../components/Banner";
import List from "../../components/List";
import DashboardList from "./DashboardList";
import { useNavigate } from "react-router-dom";
import LanguageSvg from "../../assets/language.svg";
import { motion } from "framer-motion";
import containerVariants from "../../config/motionConstants";
import SettingsList from "./SettingsList";

const Dashboard = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <motion.div
      variants={containerVariants}
      initial={"hidden"}
      animate={"visible"}
      exit={"exitOut"}
    >
      <BannerSection />
      <DashboardList />
      <SettingsList />
      <List
        list={[
          {
            label: t("InterfaceLanguage"),
            action: () => navigate("/language"),
            icon: <LanguageSvg />,
          },
        ]}
      />
    </motion.div>
  );
};
export default Dashboard;
