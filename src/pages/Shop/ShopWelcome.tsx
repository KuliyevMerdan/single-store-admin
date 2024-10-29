import { useTranslation } from "react-i18next";
import WelcomeAndGuide from "../../components/WelcomeAndGuide";
import { MdOutlinePhonelinkSetup } from "react-icons/md";
import { TbBrandGoogleAnalytics } from "react-icons/tb";
import { TbDownloadOff } from "react-icons/tb";
import { useNavigate } from "react-router-dom";
import { Button } from "@telegram-apps/telegram-ui";

function ShopWelcome({
  setIsContinueClicked,
}: {
  setIsContinueClicked: (value: boolean) => void;
}) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const icons = [
    <MdOutlinePhonelinkSetup />,
    <TbBrandGoogleAnalytics />,
    <TbDownloadOff />,
  ];

  const list = [0, 1, 2].map((numb) => {
    return {
      icon: icons[numb],
      title: `CreateShopGuideListTitle${numb}`,
      description: `CreateShopGuideListDescription${numb}`,
    };
  });
  return (
    <WelcomeAndGuide
      header="CreateShopHeaderGuide"
      subHeader="CreateShopSubheaderGuide"
      list={list}
      handleMainButtonClick={() => setIsContinueClicked(true)}
      button={
        <Button mode="plain" onClick={() => navigate("/language")}>
          {t("ChooseLanguage")}
        </Button>
      }
    />
  );
}

export default ShopWelcome;
