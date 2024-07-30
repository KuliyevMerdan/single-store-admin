import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUserStore } from "../../store/userStore";
import WebApp from "@twa-dev/sdk"
import { useShopStore } from "../../store/shopInfoStore";
import { Spinner } from "@telegram-apps/telegram-ui";


const SplashScreen = () => {
    const initDataRaw = WebApp.initData
    const fetchUserData = useUserStore((state) => state.fetchUserCredentials);
    const fetchShopData = useShopStore((state) => state.fetchShopData);

    const userCredentialsLoading = useUserStore((state) => state.isLoading);
    const shopLoadingSuccess = useShopStore((state) => state.shopLoadingSuccess);
    const userCredentialsError = useUserStore((state) => state.isError);
    const userCredentials = useUserStore((state) => state.userCredentials);
    const shopId = useShopStore((state) => state.shopId);
    const isPremium = WebApp.initDataUnsafe.user?.is_premium

    const navigate = useNavigate();

    useEffect(() => {
        if(isPremium){
            fetchUserData(initDataRaw);
        }
    }, []);
    
    useEffect(() => {
        if (!userCredentialsError && userCredentialsLoading === false) {
            fetchShopData(userCredentials.userId, userCredentials.accessToken);
        }
    }, [userCredentialsLoading, userCredentialsError]);
    
    useEffect(() => {
        if (userCredentialsLoading === false && shopLoadingSuccess) {
            if (shopId !== 0) {
                navigate('/dashboard');
            } else {
                navigate('/createshop');
            }
        }
    }, [userCredentialsLoading, shopLoadingSuccess, shopId]);
    

    return (
        <>
        {
            isPremium &&
            <div className='flex justify-center items-center h-screen'><Spinner size='l' /></div>
        }
        {
            !isPremium &&
            <h1 style={{ textAlign: 'center' }}>
                You need to buy premium to open shop
            </h1>
        }
        </>
    );
};

export default SplashScreen;
