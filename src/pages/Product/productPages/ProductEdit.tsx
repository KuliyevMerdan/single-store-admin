import {  ButtonCell, Cell, IconButton, Image,  Section } from "@telegram-apps/telegram-ui";
import { Product } from '../../../types/Product';
import { useEffect, useRef, useState } from "react";
import { deleteProduct, fetchCategories, fetchProductById, updateProduct } from "../../../api/api";
import { useUserStore } from "../../../store/userStore";
import { Icon28Close } from "@telegram-apps/telegram-ui/dist/icons/28/close";
import { useProductsStore } from "../../../store/productStore";
import WebApp from "@twa-dev/sdk";
import { BackButton } from "@twa-dev/sdk/react";
import { useNavigate, useParams } from "react-router-dom";
import { useShopStore } from "../../../store/shopInfoStore";
import CustomInput from "../../../components/CustomInput";
import { IconCirclePlus } from "@tabler/icons-react";
import BigButton from "../../../components/BigButton/BigButton";

export const ProductEdit = () => {
    // Initialize productData with a default structure
    const [productData, setProductData] = useState<Product>({
        id: 0,
        name: '',
        image: null as any, // Treat as nullable initially
        imageUrl: '',
        price: 0,
        discount: 0,
        description: '',
        publishStatus: false,
        saleStatus: false,
        stock: 0,
        createdAt: '',
        updatedAt: '',
        categoryId: 0,
    });
    const [imagePreviewUrl, setImagePreviewUrl] = useState('');
    const [isSaveDisabled, setIsSaveDisabled] = useState(true);
    const [isLoading, setIsLoading] = useState(true);

    const [categories, setCategories] = useState<{ id: number; name: string }[]>([]);
    const fileInputRef =useRef<HTMLInputElement>(null);

    const token = useUserStore((state) => state.userCredentials.accessToken);
    const shopId = useShopStore((state) => state.shopId); 
    const { setReload } = useProductsStore();

    const navigate = useNavigate();
    const { id } = useParams();

    const { selectedCategoryId, setSelectedCategoryId } = useProductsStore();

    useEffect(() => {
        const loadProduct = async () => {
            setIsLoading(true);
            try {
                const product = await fetchProductById(id);
                setProductData(product);
                setImagePreviewUrl(product.imageUrl);
                if (selectedCategoryId === undefined && product.categoryId) {
                    setSelectedCategoryId(product.categoryId);
                }
            } catch (error) {
                console.error('Failed to fetch product:', error);
            } finally {
                setIsLoading(false);
            }
        };

        if (id) {
            loadProduct();
        }
    }, [id, token, selectedCategoryId, setSelectedCategoryId]);

    useEffect(() => {
        const loadCategories = async () => {
            try {
            const data = await fetchCategories(shopId);
            console.log('Fetched categories:', data);
            setCategories(data.categories);
            } catch (error) {
            console.error('Failed to fetch categories:', error);
            }
        };
    
        loadCategories();
    }, [shopId]);

    const handleInputChange = (key: keyof Product, value: string | number | File | boolean) => {
        if (typeof value === 'number') {
            if (value < 0) {
                value = 0;
            }
            if (key === 'discount' && value > productData.price) {
                value = productData.price;
            }
        }
        setProductData((prevData: Product) => ({
            ...prevData,
            [key]: value,
        }));
    };

    useEffect(() => {
        const { name, stock, price, discount, description, categoryId } = productData;
        setIsSaveDisabled(
            !name ||
            stock === undefined ||
            price === undefined ||
            discount === undefined ||
            !description ||
            !categoryId
        );
    }, [productData]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement> | React.MouseEvent<HTMLElement>) => {
        const target = e.target as HTMLInputElement;
        if (target.files && target.files[0]) {
            const file = target.files[0];
            handleInputChange('image', file);
            setImagePreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleButtonAddPhoto = () => {
        fileInputRef.current?.click();
    };

    const handleSave = async () => {
        if (isSaveDisabled) {
            return;
        }
        if (!productData.name || !productData.stock || !productData.price || !productData.discount || !productData.description || selectedCategoryId === undefined) {
            throw new Error('Missing required fields');
        }
        const formData = new FormData();
        formData.append('name', productData.name);
        formData.append('stock', productData.stock.toString());
        formData.append('price', productData.price.toString());
        formData.append('discount', productData.discount.toString());
        formData.append('description', productData.description);
        formData.append('categoryId', selectedCategoryId.toString());
        if (selectedCategoryId !== undefined) {
            formData.append('categoryId', selectedCategoryId.toString());
        }
        if (productData.image instanceof File) {
            formData.append('image', productData.image);
        }
        try {
            await updateProduct(productData.id, formData, token);
            setReload(true);
            console.log('Product updated successfully');
            navigate('/products'); // Redirect to the products list after saving
        } catch (error) {
            console.error('Error updating product:', error);
            throw error;
        }
        await updateProduct(productData.id, formData, token);
        setReload(true);
        console.log('Product updated successfully');
        navigate('/products'); // Redirect to the products list after saving
    };

    const handleDelete = () => {
        WebApp.showPopup(
            {
                title: "Confirm Deletion",
                message: "Are you sure you want to delete this item?",
                buttons: [
                    { id: 'ok', type: 'ok' },
                    { id: 'cancel', type: 'cancel' },
                ],
            },
            async (buttonId) => {
                if (buttonId === 'ok') {
                    await deleteProduct(productData.id, token);
                    console.log('Product deleted successfully');
                    setReload(true); // Trigger reload in Products component
                    navigate('/products'); // Navigate back to products list after deletion
                }
            }
        );
    };

    if (isLoading) {
        return <div>Loading...</div>; // Show loading indicator while data is being fetched
    }

    return (
        <>
        <BigButton text='Save' onClick={handleSave} touched={true}/>
        <BackButton onClick={() => { navigate('/products'); }} />
        <Section className="pb-3">
        <Cell
            after={
            <p className="text-tg-link">
                {selectedCategoryId !== undefined ? categories.find(category => category.id === Number(selectedCategoryId))?.name : "Select a Category"}
            </p>
            }
            onClick={()=>{navigate(`/select-category/${selectedCategoryId}`)}}
        >
        Category
        </Cell>
        </Section>

        <Section className="pb-3">
            <CustomInput type='text' name='Product Name' value={productData.name} placeholder="Product name"
            onChange={e => handleInputChange('name', e.target.value)}
            />
            <CustomInput 
                type='number' 
                name='Stock' 
                value={productData.stock} 
                placeholder="Stock number"
                min={0}
                onChange={e => handleInputChange('stock', Number(e.target.value))}
                suffix="Pieces"
            />

            <CustomInput 
                type='number' 
                name='Price' 
                value={productData.price} 
                placeholder="Dollars"
                min={0}
                onChange={e => handleInputChange('price', Number(e.target.value))}
                suffix="Manat"
            />
            <CustomInput 
                type='number' 
                name='Discount' 
                value={productData.discount} 
                placeholder="Discount"
                min={0}
                onChange={e => handleInputChange('discount', Number(e.target.value))}
                suffix="Discount"
            />

            <CustomInput 
                type='number' 
                name='Discounted Price' 
                value={productData.price - productData.discount} 
                placeholder="Discounted Price"
                onChange={()=>{}}
                readonly={true}
                suffix="List Price"
            />
            
        </Section> 

        <Section className="pb-3">
            <Cell
            before={<Image
                style={{ padding: 20 }}
                src={`imageUrl${imagePreviewUrl}` }
                size={48}
                />}
            after={<IconButton size="s" mode='plain'><Icon28Close/></IconButton>}
            subtitle='primary'
            >
            IMG 1
            </Cell>
            <ButtonCell onClick={handleButtonAddPhoto} before={<IconCirclePlus/>}>
                Add Image
            </ButtonCell>
            <input
            type="file"
            ref={fileInputRef}
            style={{ display: 'none' }}
            onChange={handleFileChange}
            accept="image/*"
            />
        </Section>
        <Section>
            <ButtonCell onClick={handleDelete}><span className="text-tg-destructive-text">Delete</span></ButtonCell>
        </Section>
        </>
    );
};
