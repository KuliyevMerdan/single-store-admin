import styles from "../../styles/languageSelect.module.scss";
import { BackButton } from "@twa-dev/sdk/react";
import i18n from "../../plugins/reactI18n";
import List from "../../components/List";
import { useTranslation } from "react-i18next";
import { FaCheck } from "react-icons/fa";
import { useUserStore } from "../../store/userStore";
import { motion } from "framer-motion";
import containerVariants from "../../config/motionConstants";

function LanguageSelect() {
  const { t } = useTranslation();
  const user = useUserStore((state) => state.user);
  const setUser = useUserStore((state) => state.setUser);
  const handleLanguageSelect = (value: string) => {
    i18n.changeLanguage(value);
    setUser({ ...user, language_code: value });
  };
  const listItemIcon = (lang: string) => {
    return user?.language_code === lang ? <FaCheck /> : null;
  };

  const languageList = [
    {
      label: "Türkmen",
      action: () => handleLanguageSelect("tk"),
      actionIcon: listItemIcon("tk"),
    },
    {
      label: "Русский",
      action: () => handleLanguageSelect("ru"),
      actionIcon: listItemIcon("ru"),
    },
    {
      label: "English",
      action: () => handleLanguageSelect("en"),
      actionIcon: listItemIcon("en"),
    },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial={"hidden"}
      animate={"visible"}
      exit={"exitOut"}
      className={styles["language-select-container"]}
    >
      <BackButton />
      <List list={languageList} header={t("InterfaceLanguage")} />
    </motion.div>
  );
}

export default LanguageSelect;
