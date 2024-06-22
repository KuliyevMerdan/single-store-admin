import { useEffect, useState } from 'react';
import { Banner, Avatar, InlineButtons, List, Textarea, Button } from '@telegram-apps/telegram-ui';
import { InlineButtonsItem } from '@telegram-apps/telegram-ui/dist/components/Blocks/InlineButtons/components/InlineButtonsItem/InlineButtonsItem';
import '@telegram-apps/telegram-ui/dist/styles.css';
import { IconCheck, IconEditCircle, IconUserCircle } from '@tabler/icons-react';
import { updateShop, fetchShopInfo, imageUrl } from '../../api';


export const ShopInfo = (shopId: any, token : any) => {
    const [description, setDescription] = useState('');
    const [avatarSrc, setAvatarSrc] = useState<string | any | null>(null);
    const [shopName, setShopName] = useState('');

    shopId = "1";
    token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3MTg3OTk4MTgsImlhdCI6MTcxODcxMzQxOCwidXNlcl9pZCI6OH0.5t3XxuReNiF10wYty7GGArHLK6baUs0VLzSLjgZFRBg";

    useEffect(() => {
        const loadShopInfo = async () => {
            try{
                const shopInfo = await fetchShopInfo(shopId);
                setDescription(shopInfo.description);
                setAvatarSrc(imageUrl + shopInfo.image);
                setShopName(shopInfo.shopName);
            } catch (error) {
                console.error('Error fetching shop info:', error);
            }
        };
        loadShopInfo();
    }, []);
    

    const handleImageUpload = (event: any) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setAvatarSrc(reader.result);
            };
            reader.readAsDataURL(file);
        }
        const formData = new FormData();
        formData.append('image', file);
        updateShop(shopId, formData, token)
    };

    const triggerImageUpload = () => {
        const avatarUpload = document.getElementById('avatar-upload');
        if (avatarUpload) {
             avatarUpload.click();
        }
    };

    const handleDescriptionChange = async (event: any) => {
        const formData = new FormData();
        formData.append('description', event.target.value);
        updateShop(shopId, formData, token)
        setDescription(event.target.value);
    };

    return (
        <>
            <List >
                <Banner
                    background={<img alt="Nasa streams" src="https://www.nasa.gov/wp-content/uploads/2023/10/streams.jpg?resize=1536,864" style={{ width: '100%' }} />}
                    header={shopName}
                    type="section"
                >
                    <label htmlFor="avatar-upload">
                        <Avatar size={96} src={avatarSrc} />
                    </label>
                    <input
                        id="avatar-upload"
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={handleImageUpload}
                    />
                </Banner>

                <InlineButtons mode="bezeled" style={{ padding: 25 }}>
                    <InlineButtonsItem text="Edit Banner">
                        <IconEditCircle />
                    </InlineButtonsItem>
                    <InlineButtonsItem text="Edit Logo" onClick={triggerImageUpload}>
                        <IconUserCircle />
                    </InlineButtonsItem>
                </InlineButtons>

                <Textarea
                    status="focused"
                    header="Change Your Shop Description"
                    style={{ display: "flex", width: '100%', height: '14em' }}
                    placeholder="Shop Description"
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                />
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <Button
                        style={{ width: '4em', marginRight: '1em', marginBottom: '1em' }}
                        Component="div"
                        onClick={() => { handleDescriptionChange({target: {value: ''}})}}
                    >
                        <IconCheck />
                    </Button>
                </div>
            </List>
        </>
    );
};
