import WebApp from "mk-start-sdk";
import { darkTheme, lightTheme, sharedTheme } from "../plugins/antd";
import { useThemeStore } from "../store/themeStore";
import { useUserStore } from "../store/userStore";
import { useCallback, useEffect, useState } from "react";
import dayjs from "dayjs";
import i18n from "../plugins/reactI18n";
import WebView from "mk-start-sdk";
import ru from "antd/locale/ru_RU";
import en from "antd/locale/en_US";
import tk from "antd/locale/tk_TK";
import { darkLayoutColor, lightLayoutColor } from "../config/themeConstants";

export const useAppHook = () => {
  const { theme, setPrimaryColor, setTheme, primaryColor } = useThemeStore(
    (state) => state
  );

  const themeChanger = () => {
    WebApp.setHeaderColor(
      theme === "dark" ? darkLayoutColor : lightLayoutColor
    );

    return {
      ...sharedTheme,
      ...(theme === "dark" ? darkTheme : lightTheme),
    };
  };

  const webAppThemeHandler = useCallback(() => {
    const newTheme = WebApp.colorScheme || "dark";
    const newThemeColor =
      "button_color" in (WebApp?.themeParams || {})
        ? WebApp?.themeParams?.button_color
        : "#4577EF";

    setTheme(newTheme);
    setPrimaryColor(newThemeColor);
    WebApp.setHeaderColor(
      newTheme === "dark" ? darkLayoutColor : lightLayoutColor
    );

    //eslint-disable-next-line
  }, [WebApp]);

  const themeToken = themeChanger();
  WebView.onEvent("themeChanged", () => {
    webAppThemeHandler();
  });

  const user = useUserStore((state) => state.user);

  const antdLang = () => {
    const languageValue =
      user?.language_code ?? localStorage.getItem("I18N_LANGUAGE");
    switch (languageValue) {
      case "tk":
        return tk;
      case "en":
        return en;
      case "ru":
        return ru;
      default:
        return tk;
    }
  };
  const [languageL, setlanguageL] = useState(antdLang);
  useEffect(() => {
    if (WebApp) {
      WebApp.expand();
      WebApp.enableClosingConfirmation();
      webAppThemeHandler();
    }
    //eslint-disable-next-line
  }, [WebApp]);
  useEffect(() => {
    setlanguageL(antdLang);
    dayjs.locale(user?.language_code ?? "tk");
    localStorage.setItem("I18N_LANGUAGE", user?.language_code ?? "tk");
    i18n.changeLanguage(user?.language_code);
    //eslint-disable-next-line
  }, [user?.language_code]);

  const antTheme = {
    ...themeToken,
    token: {
      ...sharedTheme.token,
      ...themeToken?.token,
      colorPrimary: primaryColor,
    },
  };

  return { antTheme, languageL };
};
