import { useTranslation } from "react-i18next";
import WelcomeAndGuide from "../../components/WelcomeAndGuide";
import { HiFolderAdd } from "react-icons/hi";
import { IoPricetag } from "react-icons/io5";
import { MdCompare } from "react-icons/md";
import { useNavigate } from "react-router-dom";

function CategoryWelcome({
  setIsContinueClicked,
}: {
  setIsContinueClicked: (value: boolean) => void;
}) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const icons = [<HiFolderAdd />, <IoPricetag />, <MdCompare />];

  const list = [0, 1, 2].map((numb) => {
    return {
      icon: icons[numb],
      title: `CreateCategoryGuideListTitle${numb}`,
      description: `CreateCategoryGuideListDescription${numb}`,
    };
  });
  return (
    <WelcomeAndGuide
      mainButtonText={t("AddCategory")}
      header="CreateCategoryHeaderGuide"
      subHeader="CreateCategorySubheaderGuide"
      list={list}
      handleMainButtonClick={() => {
        setIsContinueClicked(true);
        navigate("/categories/new");
      }}
    />
  );
}

export default CategoryWelcome;
