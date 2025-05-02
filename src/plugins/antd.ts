import { theme } from "antd";
import type { ThemeConfig } from "antd/es/config-provider/context";
import { AliasToken } from "antd/es/theme/internal";

type TFontItem = {
  size: string;
  fontWeight: string;
};
type TFont = {
  lg: TFontItem;
  md: TFontItem;
  sm: TFontItem;
};

interface CustomAliasToken extends AliasToken {
  colorPrimaryBackground: string,
  colorPrimary: string;
  primaryColor: string;
  secondaryColor: string;
  tertiaryColor: string;
  errorColor: string;
  primaryContainer: string;
  secondaryContainer: string;
  tertiaryContainer: string;
  errorContainer: string;
  fontDisplay: TFont;
  fontHeadline: TFont;
  fontTitle: TFont;
  fontLabel: TFont;
  fontBody: TFont;
  fontWeightRegular: string;
  fontWeightMedium: string;
  fontWeightSemibold: string;
  fontWeightBold: string;
  telecommunication: string;
  colorSurface: string;
  colorOutline: string;
  colorOutlineVariant: string;
  colorOnSurfaceVar: string;
  colorOnBackground: string;
  colorOnPrimary: string;
  colorBackground: string;
  colorBAndW: string;
  colorSegmentBackground: string;
}

const sharedTheme: ThemeConfig = {
  cssVar: true,
  token: {
    colorPrimary: "#4577EF",
    fontFamily: "'SF Pro Display', sans-serif",
    colorTelecommunication: "#687CE6",
    colorOutline: "#757988",

    fontWeightRegular: "400",
    fontWeightMedium: "500",
    fontWeightSemibold: "600",
    fontWeightBold: "700",
    borderRadius: 9999,
    successColor: "#17B26A",
    padding: "16px",
  } as unknown as CustomAliasToken,
  components: {
    Button: {
      borderRadius: 9999,
      colorPrimaryHover: "#4577EF",
    },
  },
};
const lightTheme: ThemeConfig = {
  algorithm: theme.defaultAlgorithm,
  token: {
    colorPrimaryBackground: "red",
    colorTextDisabled: "#666",
    colorBgContainer: "#FFFFFF",
    colorTextSecondary: "#676767",
    boxShadow: "0px 2px 8px 0px rgba(0, 0, 0, 0.15)",
    colorBorderSecondary: "rgba(0, 0, 0, 0.06)",
    colorIcon: "rgba(0,0,0, 0.45)",
    colorInfoBg: "#F5F5F5",
    colorBgBase: "#FAFAFA",
    colorBackground: "#F2F6F7",
    colorSurface: "#FFFFFF",
    colorOnPrimary: "#FFFFFF",
    colorOnBackground: "#1A1B25",
    colorOutlineVariant: "#C5CCD9",
    colorPrimary: "#2944F6",
    primaryColor: "#2944F6",
    secondaryColor: "#38404A",
    tertiaryColor: "#006B57",
    errorColor: "#BF002B",
    primaryContainer: "#DDEBFF",
    secondaryContainer: "#5B636E",
    tertiaryContainer: "#40D9B5",
    errorContainer: "#FFB3B2",
    colorOnSurfaceVar: "#C5C5D9",
    colorBAndW: "#FFFFFF",
    colorSegmentBackground: "#D3D3D4",
  } as CustomAliasToken,
};
const darkTheme: ThemeConfig = {
  algorithm: [theme.darkAlgorithm],
  token: {
    colorPrimaryBackground: "green",
    colorTextSecondary: "#ffffff80",
    boxShadow: "0px 2px 8px 0px rgba(255, 255, 255, 0.15)",
    colorIcon: "rgba(255,255,255, 0.45)",
    colorBorderSecondary: "rgba(255, 255, 255, 0.06)",
    // colorBgElevated: '#141414',
    colorInfoBg: "#141414",
    colorBackground: "#000000",
    colorSurface: "#181819",
    colorOnPrimary: "#C1DAFF",
    colorOnBackground: "#E2E1EF",
    colorOutlineVariant: "#444656",
    colorPrimary: "#C1DAFF",
    primaryColor: "#C1DAFF",
    secondaryColor: "#BFC7D4",
    tertiaryColor: "#61F3CE",
    errorColor: "#FF525D",
    primaryContainer: "#283DDA",
    secondaryContainer: "#424A55",
    tertiaryContainer: "#24C8A5",
    errorContainer: "#92001E",
    colorBAndW: "#020617",
    colorSegmentBackground: "#2A2A2B",
  } as CustomAliasToken,
};

export { sharedTheme, darkTheme, lightTheme };
