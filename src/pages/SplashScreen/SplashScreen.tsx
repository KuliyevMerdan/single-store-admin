import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUserStore } from "../../store/userStore";
import SpinnerFull from "../../components/SpinnerFull/SpinnerFull";
import retrieveLaunchParams from "../../helper/retrieveLaunchParams";

const SplashScreen = () => {
    const { initDataRaw } = retrieveLaunchParams();
    const fetchUserData = useUserStore((state) => state.fetchUserCredentials);
    const fetchShopData = useUserStore((state) => state.fetchShopData);

    const userCredentialsLoading = useUserStore((state) => state.isLoading);
    const userCredentialsError = useUserStore((state) => state.isError);
    const userCredentials = useUserStore((state) => state.userCredentials);
    const shopId = useUserStore((state) => state.shopId);

    const navigate = useNavigate();

    useEffect(() => {
        if (userCredentialsLoading) {
            fetchUserData(initDataRaw);
        }
    }, [userCredentialsLoading]);

    useEffect(() => {
        if (userCredentialsError === false) {
            fetchShopData(userCredentials.tenantId);
        }
    }, [userCredentialsError, userCredentials.tenantId]);

    useEffect(() => {
        if (shopId !== 0) {
            navigate('/dashboard');
        } else {
            navigate('/create-shop');
        }
    }, [shopId]);

    return (
        <>
            <SpinnerFull />
        </>
    );
};

export default SplashScreen;
