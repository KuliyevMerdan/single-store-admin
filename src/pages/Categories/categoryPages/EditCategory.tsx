import { Cell, Section } from "@telegram-apps/telegram-ui";
import CustomInput from "../../../components/CustomInput";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import BigButton from "../../../components/BigButton/BigButton";
import { BackButton } from "@twa-dev/sdk/react";
import { useCategoriesStore } from "../../../store/categoriesStore";
import { useShopStore } from "../../../store/shopInfoStore";
import { deleteCategory, updateCategory } from "../../../api/api";
import { useUserStore } from "../../../store/userStore";
import WebApp from "@twa-dev/sdk";

export const EditCategory = () => {
  const { id } = useParams<{ id: string }>(); // ensure id is a string
  const navigate = useNavigate();

  const { categories, loadCategories } = useCategoriesStore();
  const shopId = useShopStore((state) => state.shopId);
  const token = useUserStore((state) => state.userCredentials.accessToken);

  useEffect(() => {
    loadCategories(shopId);
  }, [loadCategories, shopId]);

  const category = categories.find((category: any) => category.id === Number(id));
  const [categoryValue, setCategoryValue] = useState(category?.name || '');

  const handleUpdateCategory = async (id: number, name: string) => {
    try {
      const success = await updateCategory(id, { name, shopId }, token);
      if (success) {
        loadCategories(shopId);
        navigate('/categories'); // Redirect to categories page on success
      }
    } catch (error) {
      console.error('Error updating category:', error);
    }
  };

  const handleDelete = (id: number) => {
    WebApp.showPopup(
      {
        title: "Confirm Deletion",
        message: "Are you sure you want to delete this Category?",
        buttons: [
          { id: 'ok', type: 'ok' },
          { id: 'cancel', type: 'cancel' },
        ],
      },
      async (buttonId) => {
        if (buttonId === 'ok') {
          try {
            const response = await deleteCategory(id, token);
            console.log('Delete response:', response); // Debugging output
            if (response.success) {
              loadCategories(shopId);
              navigate('/categories'); // Redirect after successful deletion
            } else {
              console.error('Error deleting category:', response.error);
              // Optionally show an error message to the user
              alert(`Error deleting category: ${response.error}`);
            }
          } catch (error) {
            console.error('Error in delete request:', error);
            // Optionally show an error message to the user
            alert('An error occurred while trying to delete the category.');
          }
        }
      }
    );
  };

  if (!category) {
    // Handle the case when the category is not found
    return <div>Category not found</div>;
  }

  return (
    <>
      <BackButton onClick={() => navigate('/categories')} />
      <Section>
        <CustomInput
          type="text"
          name="Category Name"
          placeholder="Category Name"
          value={categoryValue}
          onChange={(e) => setCategoryValue(e.target.value)}
        />
      </Section>
      <p className="text-tg-hint text-left pt-2 px-5 text-sm">
        Enter category name that you want to edit.
      </p>

      <Section className="pt-5">
        <Cell key="categoryDelete" onClick={() => handleDelete(category.id)}>
          <p className="text-tg-destructive-text">Delete Category</p>
        </Cell>
      </Section>

      <BigButton
        text="Save"
        touched={true}
        handleSave={() => handleUpdateCategory(category.id, categoryValue)}
      />
    </>
  );
};
