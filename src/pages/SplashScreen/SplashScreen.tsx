import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUserStore } from "../../store/userStore";
import SpinnerFull from "../../components/SpinnerFull/SpinnerFull";
import WebApp from "@twa-dev/sdk"


const SplashScreen = () => {
    const initDataRaw = WebApp.initData
    const fetchUserData = useUserStore((state) => state.fetchUserCredentials);
    const fetchShopData = useUserStore((state) => state.fetchShopData);

    const userCredentialsLoading = useUserStore((state) => state.isLoading);
    const shopLoadingSuccess = useUserStore((state) => state.shopLoadingSuccess);
    const userCredentialsError = useUserStore((state) => state.isError);
    const userCredentials = useUserStore((state) => state.userCredentials);
    const shopId = useUserStore((state) => state.shopId);
    const isPremium = WebApp.initDataUnsafe.user?.is_premium

    const navigate = useNavigate();

    useEffect(() => {
        if(isPremium){
            fetchUserData(initDataRaw);
        }
    }, []);
    
    useEffect(() => {
        if (!userCredentialsError && userCredentialsLoading === false) {
            fetchShopData(userCredentials.tenantId, userCredentials.accessToken);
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
    
    
    
    
    // useEffect(() => {
    //     if (shopId !== 0) {
    //         navigate('/dashboard');
    //     } else {
    //         navigate('/createshop');
    //     }
    // }, [shopId]);


    return (
        <>
        {
            isPremium &&
            <SpinnerFull />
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
