// CategorySelectForProduct.tsx

import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useProductsStore } from "../../../store/productStore";
import { fetchCategories } from "../../../api/api";
import { useShopStore } from "../../../store/shopInfoStore";
import { BackButton } from "@twa-dev/sdk/react";
import { Cell, Radio, Section } from "@telegram-apps/telegram-ui";

export const CategorySelectForProduct = () => {
    const [categories, setCategories] = useState<{ id: number; name: string }[]>([]);
    const [loading, setLoading] = useState(true);
    const shopId = useShopStore((state) => state.shopId);
    const navigate = useNavigate();

    const { selectedCategoryId, setSelectedCategoryId, setHasCategoryChanged } = useProductsStore();

    useEffect(() => {
        const loadCategories = async () => {
            setLoading(true);
            try {
                const data = await fetchCategories(shopId);
                console.log("Fetched categories:", data);
                if (data && data.categories) {
                    setCategories(data.categories);
                } else {
                    console.error("Invalid categories data:", data);
                }
            } catch (error) {
                console.error("Failed to fetch categories:", error);
            } finally {
                setLoading(false);
            }
        };

        loadCategories();
    }, [shopId]);

    const handleCategoryChange = (categoryId: number) => {
        setSelectedCategoryId(categoryId); // Update the selected category ID
        setHasCategoryChanged(true); // Set the hasCategoryChanged flag to true
    };

    if (loading) {
        return <div>Loading...</div>; // Display loading indicator
    }

    return (
        <>
            <BackButton onClick={() => navigate(-1)} />
            <Section>
                <form>
                    {categories.map((category) => (
                        <Cell
                            Component="label"
                            key={category.id}
                            before={
                                <Radio
                                    name="category"
                                    value={category.id}
                                    checked={selectedCategoryId == category.id}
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
