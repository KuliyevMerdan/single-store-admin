import { useEffect, useState } from "react";
import { useShopStore } from "../../../store/shopInfoStore";
import { fetchCategories } from "../../../api/api";
import { Cell, Radio, Section } from "@telegram-apps/telegram-ui";
import { useNavigate, useParams } from "react-router-dom";
import { BackButton } from "@twa-dev/sdk/react";
import { useProductsStore } from "../../../store/productStore";

export const CategorySelectForProduct = () => {
    const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
    const shopId = useShopStore((state) => state.shopId);
    const { categoryId } = useParams();
    const navigate = useNavigate();

    const {selectedCategoryId, setSelectedCategoryId} = useProductsStore();


    useEffect(() => {
        const loadCategories = async () => {
        try {
            const data = await fetchCategories(shopId);
            console.log('Fetched categories:', data);
            setCategories(data.categories);

            if (categoryId) {
            setSelectedCategoryId(categoryId); // Set initial category from URL
            }
        } catch (error) {
            console.error('Failed to fetch categories:', error);
        }
        };

        loadCategories();
    }, [shopId, categoryId]);

    const handleCategoryChange = (categoryId: string) => {
        setSelectedCategoryId(categoryId);
        console.log('Selected Category ID:', categoryId);
    };

    return (
        <>
        <BackButton onClick={() => navigate(-1)} />
        <Section>
            <form>
            {categories.map((category) => (
                <Cell
                Component='label'
                key={category.id}
                before={
                    <Radio
                    name="category"
                    value={category.id}
                    checked={selectedCategoryId === category.id}
                    onChange={() => handleCategoryChange(category.id)}
                    />
                }
                >
                {category.name}
                </Cell>
            ))}
            </form>
        </Section>
        </>
    );
};
