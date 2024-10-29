import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useShopStaticStore } from "../../store/shopStore";
import { useUserStore } from "../../store/userStore";

const Protected = ({ outlet }: { outlet: JSX.Element }) => {
  const { t } = useTranslation();

  // const isPremium = WebApp.initDataUnsafe.user?.is_premium
  const isPremium = true;
  const navigate = useNavigate();
  const shopData = useShopStaticStore((state) => state.shopData);
  const fetchUserData = useUserStore((state) => state.fetchUserCredentials);
  const fetchShopData = useShopStaticStore((state) => state.fetchShopData);
  const userCredentials = useUserStore((state) => state.userCredentials);

  useEffect(() => {
    if (!userCredentials?.data?.accessToken) {
      fetchUserData();
    }

    //eslint-disable-next-line
  }, [userCredentials]);

  useEffect(() => {
    if (!userCredentials?.isError && !userCredentials?.isLoading) {
      fetchShopData(); // This will fetch the shop data without blocking UI updates
    }
    //eslint-disable-next-line
  }, [userCredentials]);

  useEffect(() => {
    if (!userCredentials?.isLoading && !shopData?.isLoading) {
      if (shopData?.data?.id && shopData?.data?.id === "new") {
        navigate("/shop");
      }
    }
    //eslint-disable-next-line
  }, [userCredentials, shopData]);

  return !isPremium ? (
    <h1 style={{ textAlign: "center" }}>{t("PremiumRequired")}</h1>
  ) : (
    <>{outlet}</>
  );
};

export default Protected;
