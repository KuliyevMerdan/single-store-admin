import { useTranslation } from "react-i18next";
import styles from "../styles/welcomeAndGuide.module.scss";
import { MainButton } from "mk-start-sdk/react";

import { useEffect } from "react";
import WebApp from "mk-start-sdk";
import { useThemeStore } from "../store/themeStore";
import {
  darkBackgroundColor,
  darkLayoutColor,
  lightBackgroundColor,
  lightLayoutColor,
} from "../config/themeConstants";

type TListItem = {
  title: string;
  description: string;
  icon: any;
};

type TProps = {
  header: string;
  subHeader: string;
  list: TListItem[];
  button?: any;
  mainButtonText?: string;
  handleMainButtonClick: () => void;
};
function WelcomeAndGuide({
  header,
  subHeader,
  list,
  button,
  mainButtonText = "Continue",
  handleMainButtonClick,
}: TProps) {
  const { t } = useTranslation();
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    WebApp.setHeaderColor(
      theme === "dark" ? darkBackgroundColor : lightBackgroundColor
    );

    return () => {
      WebApp.setHeaderColor(
        theme === "dark" ? darkLayoutColor : lightLayoutColor
      );
    };
    //eslint-disable-next-line
  }, []);
  const listItem = ({ title, description, icon }: TListItem) => {
    return (
      <div className={styles["list-item"]} key={title}>
        <div className={styles["list-item-icon"]}>{icon}</div>
        <div className={styles["list-item-right"]}>
          <div className={styles["list-item-title"]}>{t(title)}</div>
          <div className={styles["list-item-description"]}>
            {t(description)}
          </div>
        </div>
      </div>
    );
  };
  return (
    <div className={styles["guide-container"]}>
      <div className={styles["header"]}>{t(header)}</div>
      <div className={styles["sub-header"]}>{t(subHeader)}</div>

      <div className={styles["list"]}>
        {list?.map((item) => listItem(item))}
      </div>

      <div className={styles["button"]}>{button}</div>
      <MainButton text={t(mainButtonText)} onClick={handleMainButtonClick} />
    </div>
  );
}

export default WelcomeAndGuide;
