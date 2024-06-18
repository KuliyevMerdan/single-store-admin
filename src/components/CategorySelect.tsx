import { useEffect, useState } from "react";
import { fetchCategeries } from "../api";
import { Select,List } from "@telegram-apps/telegram-ui";


export const CategorySelect = ({ onSelect }: { onSelect: (category: string) => void }) => {    const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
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

      const handleChange = (e: any) => {
        onSelect(e.target.value);
      };

    return(
        <List style={{
            background: 'var(--tgui--secondary_bg_color)'
          }}>
              <Select header="Select Category" onSelect={handleChange} >
              {categories.map((category) => (
                <option key={category.id}>
                  {category.name}
                  </option>
              ))}
              </Select>
        </List>
    )
};