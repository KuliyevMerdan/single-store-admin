import { useEffect } from 'react';
import { Button, Cell, Divider, IconButton, Input, List, Modal } from '@telegram-apps/telegram-ui';
import { ModalHeader } from '@telegram-apps/telegram-ui/dist/components/Overlays/Modal/components/ModalHeader/ModalHeader';
import { ModalClose } from '@telegram-apps/telegram-ui/dist/components/Overlays/Modal/components/ModalClose/ModalClose';
import { Icon28Close } from '@telegram-apps/telegram-ui/dist/icons/28/close';
import { IconEdit, IconTrash } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';
import { BackButton } from '@twa-dev/sdk/react';

import { useCategoriesStore } from '../../store/categoriesStore';
import { useUserStore } from '../../store/userStore'; // adjust the import based on your file structure

import {  createCategory, updateCategory } from '../../api';


import '@telegram-apps/telegram-ui/dist/styles.css';


export const Categories = () => {
  const { categories, loadCategories, handleInputChange } = useCategoriesStore();
  const navigate = useNavigate();
  const token = useUserStore((state)=> state.userCredentials.accessToken)
  const shopId = useUserStore((state)=> state.shopId)

  useEffect(() => {
    loadCategories(shopId);
  }, [loadCategories]);
  const handleSubmit = async (token: string) => {
    const categoryData = {
      shopId: 1,
      name: useCategoriesStore.getState().inputValue,
    };
    await createCategory(categoryData, token);
    useCategoriesStore.getState().loadCategories(shopId);
  }

  const hendleupdateCategory = async (id: number, name: any, token: string) => {
    await updateCategory(id, { name }, token);
    useCategoriesStore.getState().loadCategories(shopId);
  }

  return (
    <List style={{ padding: 16 }}>
      <BackButton onClick={() => navigate('/dashboard')} />
      {categories.map(category => (
        <Cell className='cell' key={category.id} 
          after={
            <div>
              <Modal
                trigger={<IconButton mode='bezeled' size="s" style={{ marginRight: 10 }}><IconEdit /></IconButton>}
              >
                <Input
                  header="Input"
                  value={category.name}
                  onChange={(e) => handleInputChange(e.target.value)}
                />
                <ModalClose>
                  <div style={{ display: 'flex', justifyContent: 'center', padding: 20 }}>
                    <Button size="s" onClick={() => hendleupdateCategory(category.id, category.name, token)}>Edit</Button>
                  </div>
                </ModalClose>
              </Modal>
              <IconButton mode='bezeled' size="s"><IconTrash /></IconButton>
            </div>
          }
        >
          {category.name}
        </Cell>
      ))}
      <Divider />
      <Cell className='cell2'>
        <Modal className='modal'
          trigger={<Button size='s'>Add Category</Button>}
          header={
            <ModalHeader after={<ModalClose><Icon28Close /></ModalClose>}>
              Add Category
            </ModalHeader>
          }
        >
          <div style={{ padding: 20 }}>
            <Input
              header="Input"
              placeholder="Category Name"
              onChange={(e) => handleInputChange(e.target.value)}
            />
            <ModalClose>
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: 20 }}>
                <Button size="s" onClick={() => handleSubmit(token)}>Submit</Button>
              </div>
            </ModalClose>
          </div>
        </Modal>
      </Cell>
    </List>
  );
};

