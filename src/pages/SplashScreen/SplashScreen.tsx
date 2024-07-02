import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUserStore } from "../../store/userStore";
import SpinnerFull from "../../components/SpinnerFull/SpinnerFull";
import WebApp from "@twa-dev/sdk"
//import { retrieveLaunchParams } from "@twa.js/sdk-react";
// import retrieveLaunchParams from "../../helper/retrieveLaunchParams";

const SplashScreen = () => {
    const initDataRaw = WebApp.initData
    //const { initDataRaw } = retrieveLaunchParams();
    const fetchUserData = useUserStore((state) => state.fetchUserCredentials);
    const fetchShopData = useUserStore((state) => state.fetchShopData);

    const userCredentialsLoading = useUserStore((state) => state.isLoading);
    const shopLoadingSuccess = useUserStore((state) => state.shopLoadingSuccess);
    const userCredentialsError = useUserStore((state) => state.isError);
    const userCredentials = useUserStore((state) => state.userCredentials);
    const shopId = useUserStore((state) => state.shopId);

    const navigate = useNavigate();

    useEffect(() => {
        fetchUserData(initDataRaw);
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
            <SpinnerFull />
        </>
    );
};

export default SplashScreen;
