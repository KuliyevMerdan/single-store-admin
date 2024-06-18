import { useEffect, useState } from 'react';
import { Button, Cell, Divider, Input, List, Modal } from '@telegram-apps/telegram-ui';
import { fetchCategeries , createCategory} from '../../api';
import { ModalHeader } from '@telegram-apps/telegram-ui/dist/components/Overlays/Modal/components/ModalHeader/ModalHeader';
import { ModalClose } from '@telegram-apps/telegram-ui/dist/components/Overlays/Modal/components/ModalClose/ModalClose';
import { Icon28Close } from '@telegram-apps/telegram-ui/dist/icons/28/close';

export const Categories = (token: any ) => {
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const [inputValues, setInputValues] = useState<{ name: string }>({
    name: '',
  })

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

  const handleInputChange = (field: string, value: any) => {
    setInputValues(prevValues => ({
      ...prevValues,
      [field]: value,
    }));
  };

  const handleSubmit = async () => {
    const categoryData = {
      shopId: 1,
      name: inputValues.name
    };
    createCategory(categoryData, token)

  }

  return (
    <List
      style={{
        background: 'var(--tgui--secondary_bg_color)',
        padding: 16
      }}
    >
      <div
        style={{
          background: 'var(--tgui--bg_color)'
        }}
      >
        {categories.map(category => (
          <Cell key={category.id}>
            {category.name}
          </Cell>
        ))}
        <Divider />
        <Cell>
          <Modal
          trigger={<Button size='s'  >Add Category</Button>}
          header={<ModalHeader after={<ModalClose><Icon28Close style={{color: 'var(--tgui--plain_foreground)'}} /></ModalClose>}> Add Category</ModalHeader>}
          >
            <Input header="Category" placeholder="Category Name" onChange={e => handleInputChange('name', e.target.value)}/>
            <ModalClose>
            <div style={{display: 'flex', justifyContent: 'center', padding: 20}}>
              <Button size="s" onClick={handleSubmit}>Submit</Button>
            </div>       
          </ModalClose>
          </Modal>
        </Cell>
      </div>
    </List>
  );
};

