import { MainButton } from "@twa-dev/sdk/react";
import WebApp from "@twa-dev/sdk";
import { useState, useEffect } from "react";

const BigButton = ({ text, touched, handleSave }: any) => {
  const [color, setColor] = useState(WebApp.themeParams.bg_color);
  const [textColor, setTextColor] = useState(WebApp.themeParams.text_color);

  useEffect(() => {
    if (!touched) {
      setColor(WebApp.themeParams.bg_color);
      setTextColor(WebApp.themeParams.text_color);
    } else {
      setColor(WebApp.themeParams.button_color);
      setTextColor(WebApp.themeParams.button_text_color);
    }
  }, [touched]);

  return (
    <MainButton 
      color={color}
      textColor={textColor}
      disabled={!touched}
      text={text}
      onClick={handleSave}
    />
  );
};

export default BigButton;
