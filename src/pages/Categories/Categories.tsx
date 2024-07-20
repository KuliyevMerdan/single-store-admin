import { useEffect, useState } from 'react';
import { Button, Cell, Divider, IconButton, Input, List, Modal } from '@telegram-apps/telegram-ui';
import { ModalHeader } from '@telegram-apps/telegram-ui/dist/components/Overlays/Modal/components/ModalHeader/ModalHeader';
import { ModalClose } from '@telegram-apps/telegram-ui/dist/components/Overlays/Modal/components/ModalClose/ModalClose';
import { Icon28Close } from '@telegram-apps/telegram-ui/dist/icons/28/close';
import { IconEdit, IconTrash } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';
import { BackButton } from '@twa-dev/sdk/react';
import { useCategoriesStore } from '../../store/categoriesStore';
import { useUserStore } from '../../store/userStore'; // adjust the import based on your file structure
import { createCategory, updateCategory } from '../../api/api';
import '@telegram-apps/telegram-ui/dist/styles.css';
import WebApp from '@twa-dev/sdk';
import { useShopStore } from '../../store/shopInfoStore';

export const Categories = () => {
  const [categoryValue, setCategoryValue] = useState('');
  const { categories, loadCategories } = useCategoriesStore();
  //const [addValue, setAddValue] = useState('');
  const navigate = useNavigate();
  const token = useUserStore((state) => state.userCredentials.accessToken);
  const shopId = useShopStore((state) => state.shopId);
  const deleteCategory = useCategoriesStore((state) => state.deleteCategory);

  let addValue = categoryValue;

  useEffect(() => {
    loadCategories(shopId);
  }, [loadCategories, shopId]);

  const handleSubmit = async () => {
    if (addValue) {
      const categoryData = {
        shopId,
        name: addValue,
      };
      const response = await createCategory(categoryData, token);
      if (response !== 'error') {
        loadCategories(shopId);
      }
    }  else {
      WebApp.showAlert("Please fill out all fields.");
    }
  };

  // const deleteItem = (id: number) => {
  //   deleteCategory(id, token);
  // }

  const handleDelete = (id: number) => {
    WebApp.showPopup({
      title: "Confirm Deletion",
      message: "Are you sure you want to delete this Category?",
      buttons: [
        { id: 'ok', type: 'ok' },
        { id: 'cancel', type: 'cancel' },
      ],
    },  (buttonId) => {
      if (buttonId === 'ok') {
        deleteCategory(id, token)
      }
    });
  };

  const handleUpdateCategory = async (id: number, name: string) => {
    try {
        const success = await updateCategory(id, { name, shopId }, token);
        if (success) {
            loadCategories(shopId);
        }
    } catch (error) {
        console.error('Error updating category:', error);
    }
};


  return (
    <List style={{ padding: 16 }}>
      <BackButton onClick={() => navigate('/dashboard')} />
      {categories.map(category => (
        <Cell
          className="cell"
          key={category.id}
          after={
            <div>
              <Modal
                trigger={<IconButton mode="bezeled" size="s" style={{ marginRight: 10 }}><IconEdit /></IconButton>}
              >
                <Input
                  header="Edit Category"
                  defaultValue={category.name}
                  onChange={(e) => setCategoryValue(e.target.value)}
                />
                <ModalClose>
                  <div style={{ display: 'flex', justifyContent: 'center', padding: 20 }}>
                    <Button size="s" onClick={() => handleUpdateCategory(category.id, categoryValue)}>Edit</Button>
                  </div>
                </ModalClose>
              </Modal>
              <IconButton onClick={() => handleDelete(category.id)} mode="bezeled" size="s"><IconTrash /></IconButton>
            </div>
          }
        >
          {category.name}
        </Cell>
      ))}
      <Divider />
      <Cell className="cell2">
        <Modal
          className="modal"
          trigger={<Button size="s">Add Category</Button>}
          header={
            <ModalHeader after={<ModalClose><Icon28Close /></ModalClose>}>
              Add Category
            </ModalHeader>
          }
        >
          <div style={{ padding: 20 }}>
            <Input
              header="Category Name"
              placeholder="Category Name"
              onChange={(e) => {addValue = e.target.value}}
            />
            <ModalClose>
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: 20 }}>
                <Button size="s" onClick={handleSubmit}>Submit</Button>
              </div>
            </ModalClose>
          </div>
        </Modal>
      </Cell>
    </List>
  );
};
