import { useEffect, useState } from 'react';
import { Button, Cell, Divider, IconButton, Input, List, Modal } from '@telegram-apps/telegram-ui';
import { fetchCategories, createCategory, updateCategory } from '../../api';
import { ModalHeader } from '@telegram-apps/telegram-ui/dist/components/Overlays/Modal/components/ModalHeader/ModalHeader';
import { ModalClose } from '@telegram-apps/telegram-ui/dist/components/Overlays/Modal/components/ModalClose/ModalClose';
import { Icon28Close } from '@telegram-apps/telegram-ui/dist/icons/28/close';
import { IconEdit, IconTrash } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';
import { BackButton } from '@twa-dev/sdk/react';
import '@telegram-apps/telegram-ui/dist/styles.css';


export const Categories = (token: any) => {
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const [inputValue, setInputValue] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchCategories();
        setCategories(data.categories);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      }
    };

    loadCategories();
  }, []);

  const handleInputChange = (e: any) => {
    try {
      // Attempt to update input value state
      setInputValue(e.target.value);
    } catch (error) {
    }
  };

  const handleSubmit = async () => {
    const categoryData = {
      shopId: 1,
      name: inputValue,
    };
    await createCategory(categoryData, token);
  };


  return (
    <List style={{  padding: 16 }}>
      <BackButton onClick={() => navigate('/')} />
        {categories.map(category => (
          <Cell key={category.id} 
          after={
            <div>
              <Modal
              trigger={<IconButton mode='bezeled' size="s" style={{ marginRight: 10 }}>
              <IconEdit/>
                </IconButton>}
              >
                <Input
                header="Input"
                value={category.name}
                onChange={(e)=> handleInputChange(e.target.value)}
                />
                  <ModalClose>
                  <div style={{ display: 'flex', justifyContent: 'center', padding: 20 }}>
                    <Button size="s" onClick={() => updateCategory(category.id, {name :category.name}, token)}>Edit</Button>
                  </div>
                  </ModalClose>
              </Modal>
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
        <Cell className='cell2'>
          <Modal className='modal'
            trigger={<Button  size='s'>Add Category</Button>}
            header={
              <ModalHeader after={<ModalClose><Icon28Close/></ModalClose>}>
                Add Category
              </ModalHeader>
            }
          >
            <div style={{ padding: 20 }}>
              <Input
                header="Input"
                placeholder="Category Name"
                onChange={(e)=> handleInputChange(e.target.value)}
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
