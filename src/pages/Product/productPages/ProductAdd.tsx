import React, { useEffect, useRef, useState } from "react";
import { ButtonCell, Cell,  IconButton, Image, Section } from "@telegram-apps/telegram-ui";
import { useProductsStore } from "../../../store/productStore";
import { Icon28Close } from "@telegram-apps/telegram-ui/dist/icons/28/close";
import WebApp from "@twa-dev/sdk";
import BigButton from "../../../components/BigButton/BigButton";
import { useUserStore } from "../../../store/userStore";
import { useShopStore } from "../../../store/shopInfoStore";
import { BackButton } from "@twa-dev/sdk/react";
import { useNavigate } from "react-router-dom";
import { fetchCategories, imageUrl } from "../../../api/api";
import CustomInput from "../../../components/CustomInput";
import { IconCirclePlus } from "@tabler/icons-react";
import AutoResizableTextarea from "../../../components/ScaleTextarea";

export const ProductAdd: React.FC = () => {
  const {
    imagePreviewUrl,
    setImagePreviewUrl,
    inputValues,
    setInputValue,
    reload,
    setReload,
    handleSubmit,
    resetValues, // Add a method to reset input values
    selectedCategoryId,
  } = useProductsStore();

  const [touched, setTouched] = useState(false);

  const token = useUserStore((state) => state.userCredentials.accessToken);
  const shopId = useShopStore((state) => state.shopId);
  const [categories, setCategories] = useState<{ id: number; name: string }[]>([]);

  const navigate = useNavigate();
  const fileInputRef =useRef<HTMLInputElement>(null);


  // Check if all fields are filled and valid
  useEffect(() => {
    console.log("Current input values:", inputValues);
    const allFieldsFilled =
      !!inputValues.name && // Ensure name is a non-empty string
      typeof inputValues.stock === "number" &&
      inputValues.stock >= 0 && // Ensure stock is a non-negative number
      typeof inputValues.price === "number" &&
      inputValues.price > 0 && // Ensure price is a positive number
      !!inputValues.categoryId && // Ensure categoryId is not null/undefined
      !!inputValues.description && // Ensure description is a non-empty string
      !!inputValues.image; // Ensure image is not null/undefined

    console.log("All fields filled:", allFieldsFilled);

    setTouched(allFieldsFilled);
  }, [inputValues]);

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

useEffect(() => {
  if (selectedCategoryId) {
    setInputValue("categoryId", Number(selectedCategoryId));
    console.log("Selected category ID:", selectedCategoryId);
  }
}, [selectedCategoryId, setInputValue]);

  const handleInputChange = (key: any, value: number | string | File) => {
    if (typeof value === "number") {
      if (value < 0) {
        value = 0;
      }
      if (key === "price" && value === -1) {
        WebApp.showAlert("Price must be greater than zero.");
        return;
      }
      if (key === "discount" && value > inputValues.price) {
        value = inputValues.price;
      }
    }
    setInputValue(key, value);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setInputValue("image", file);
      setImagePreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleProductSubmit = async () => {
    if (
      inputValues.name &&
      inputValues.stock >= 0 &&
      inputValues.price > 0 &&
      inputValues.categoryId &&
      inputValues.description &&
      inputValues.image
    ) {
      await handleSubmit(shopId, token);
      setReload(true);

      // Clear the form and reset state
      resetForm();
    } else {
      WebApp.showAlert("Please fill out all fields correctly.");
    }
  };

  const resetForm = () => {
    // Reset input values to initial state
    resetValues();

    // Clear image preview
    setImagePreviewUrl("");

    // Reset touched state
    setTouched(false);
  };

  const handleButtonAddPhoto = () => {
    fileInputRef.current?.click();
};

  useEffect(() => {
    if (reload) {
      setReload(false);
    }
  }, [reload]);

  return (
    <>
      <BackButton onClick={() => navigate("/products")} />
      <BigButton
        touched={touched}
        text="Submit"
        handleSave={() => {
          handleProductSubmit();
          navigate("/products");
        }}
      />
      <Section className="pb-3">
      <Cell
            after={
            <p className="text-tg-link">
                {selectedCategoryId !== undefined ? categories.find(category => category.id === Number(selectedCategoryId))?.name : "Select a Category"}
            </p>
            }
            onClick={()=>{navigate(`/categoryselect/${selectedCategoryId}`)}}
      >
        Category
      </Cell>
      </Section>
      
      <Section className="pb-3">
      <CustomInput 
        type='text' 
        name='Product Name' 
        value={inputValues.name || ""} 
        placeholder="Product name"
        onChange={(e) => setInputValue("name", e.target.value)}
      />
      <AutoResizableTextarea 
      value={inputValues.description} 
      onChange={(e) => handleInputChange("description", e.target.value)} 
      placeholder="Product description"/>
      
      <CustomInput 
        type='number' 
        name='Stock' 
        value={inputValues.stock} 
        placeholder="Stock number"
        min={0}
        onChange={e => handleInputChange('stock', Number(e.target.value))}
        suffix="Pieces"
      />
      <CustomInput 
      type='number' 
      name='Price' 
      value={inputValues.price} 
      placeholder="Dollars"
      min={0}
      onChange={e => handleInputChange('price', Number(e.target.value))}
      suffix="Manat"
      />
      <CustomInput 
      type='number' 
      name='Discount' 
      value={inputValues.discount} 
      placeholder="199.69"
      min={0}
      onChange={e => handleInputChange('discount', Number(e.target.value))}
      suffix="Discount"
      />
      <CustomInput 
      type='number' 
      name='Discount Price' 
      value={inputValues.price - inputValues.discount} 
      placeholder="Discounted Price"
      onChange={()=>{}}
      readonly={true}
      suffix="List Price"
      />
      </Section>

      <Section className="pb-3">
      {imagePreviewUrl && (
        <Cell
          before={<Image
            style={{ padding: 20 }}
            src={imageUrl + imagePreviewUrl}
            size={48}
          />}
          after={<IconButton size="s" mode='plain'><Icon28Close /></IconButton>}
          subtitle='primary'
        >
          IMG 1
        </Cell>
      )}
      <ButtonCell onClick={handleButtonAddPhoto} before={<IconCirclePlus />}>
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

    </>
  );
};

export default ProductAdd;
