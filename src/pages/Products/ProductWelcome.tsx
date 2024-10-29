import { useTranslation } from "react-i18next";
import WelcomeAndGuide from "../../components/WelcomeAndGuide";

import { useNavigate } from "react-router-dom";

import { BsBoxSeamFill } from "react-icons/bs";
import { HiInformationCircle } from "react-icons/hi";
import { GiPieChart } from "react-icons/gi";

function ProductWelcome({
  setIsContinueClicked,
}: {
  setIsContinueClicked: (value: boolean) => void;
}) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const icons = [<BsBoxSeamFill />, <HiInformationCircle />, <GiPieChart />];

  const list = [0, 1, 2].map((numb) => {
    return {
      icon: icons[numb],
      title: `CreateProductGuideListTitle${numb}`,
      description: `CreateProductGuideListDescription${numb}`,
    };
  });
  return (
    <WelcomeAndGuide
      mainButtonText={t("AddProduct")}
      header="CreateProductHeaderGuide"
      subHeader="CreateProductSubheaderGuide"
      list={list}
      handleMainButtonClick={() => {
        setIsContinueClicked(true);
        navigate("/products/new");
      }}
    />
  );
}

export default ProductWelcome;
