import { useCategoriesStore } from "../../store/categoryStore";
import "@telegram-apps/telegram-ui/dist/styles.css";
import { TCategory } from "../../types/category";
import SelectList from "../../components/SelectList";
import { useProductsStore } from "../../store/productStore";
import { isObject } from "../../functions/isObject";
import styled from "styled-components";
import { Modal } from "@telegram-apps/telegram-ui";

const StyledModal = styled(Modal)`
  max-height: 100vh;
  border-radius: 0;
  && {
    padding: 0;
    background-color: rgba(0, 0, 0, 0.4) !important;
    backdrop-filter: blur(50px); /* Adjust the value for the desired blur */
    -webkit-backdrop-filter: blur(10px);
  }
  margin: 0 !impotant;
`;
const CategorySelectModal = ({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: any;
}) => {
  const { categories, loadCategories } = useCategoriesStore();
  const productSendInfo = useProductsStore((state) => state.productSendInfo);
  const setProductSendInfo = useProductsStore(
    (state) => state.setProductSendInfo
  );

  const handleCategorySelect = (category: TCategory) => {
    setProductSendInfo({
      ...productSendInfo,
      categoryId: { ...category, value: category?.id },
    });
    setIsOpen(!isOpen);
  };
  const handleModalToggle = (e: any) => {
    setIsOpen(e);
  };
  return (
    <StyledModal
      open={isOpen}
      onOpenChange={handleModalToggle}
      dismissible={true}
    >
      <SelectList<TCategory>
        itemsData={categories}
        loadItems={loadCategories}
        handleItemSelectProps={handleCategorySelect}
        selectedValue={isObject(productSendInfo?.categoryId)}
        handleClose={() => setIsOpen(!isOpen)}
      />
    </StyledModal>
  );
};

export default CategorySelectModal;
