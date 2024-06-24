import { useEffect, useState } from 'react';
import { Button, Cell, Divider, IconButton, Input, List, Modal } from '@telegram-apps/telegram-ui';
import { fetchCategeries, createCategory } from '../../api';
import { ModalHeader } from '@telegram-apps/telegram-ui/dist/components/Overlays/Modal/components/ModalHeader/ModalHeader';
import { ModalClose } from '@telegram-apps/telegram-ui/dist/components/Overlays/Modal/components/ModalClose/ModalClose';
import { Icon28Close } from '@telegram-apps/telegram-ui/dist/icons/28/close';
import '@telegram-apps/telegram-ui/dist/styles.css';
import { IconEdit, IconTrash } from '@tabler/icons-react';


export const Categories = (token: any) => {
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const [inputValues, setInputValues] = useState<{ name: string }>({ name: '' });

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchCategeries();
        setCategories(data.categories);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      }
    };

    loadCategories();
  }, []);

  const handleInputChange = (e: any) => {
    setInputValues({ name: e.target.value });
  };

  const handleSubmit = async () => {
    const categoryData = {
      shopId: 1,
      name: inputValues.name,
    };
    await createCategory(categoryData, token);
  };

  return (
    <List style={{  padding: 16 }}>
        {categories.map(category => (
          <Cell key={category.id} 
          after={
            <div>
                 <IconButton mode='bezeled' size="s" style={{ marginRight: 10 }}>
                    <IconEdit/>
                  </IconButton>
                  <IconButton mode='bezeled' size="s" >
                    <IconTrash/>
                </IconButton>
            </div>
          
        }
          >
            {category.name}
          </Cell>
        ))}
        <Divider />
        <Cell>
          <Modal
            trigger={<Button size='s'>Add Category</Button>}
            header={
              <ModalHeader after={<ModalClose><Icon28Close style={{ color: 'var(--tgui--plain_foreground)' }} /></ModalClose>}>
                Add Category
              </ModalHeader>
            }
          >
            <div style={{ padding: 20 }}>
              <Input
                header="Category"
                placeholder="Category Name"
                onChange={handleInputChange}
              />
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: 20 }}>
                <Button size="s" onClick={handleSubmit}>Submit</Button>
              </div>
            </div>
          </Modal>
        </Cell>
    </List>
  );
};
